/**
 * Import a public Typeform into a Formloom definition.
 *
 * Typeform's API serves the definition of any *published* form without a token
 * (GET https://api.typeform.com/forms/{id}), so a share link is all we need.
 * Questions, choices, logic jumps, recall, welcome/ending screens, hidden fields
 * and theme colours carry over. Types Formloom doesn't have are reported back.
 */
import {
  defaultEnding,
  defaultProperties,
  defaultSettings,
  presetTheme,
  type Attachment,
  type Condition,
  type Ending,
  type Field,
  type FieldType,
  type FormDefinition,
  type LogicRule,
  type Theme,
} from "@/lib/schema";

/* ----------------------------------------------------------------- types */

type TfAttachment = { type?: string; href?: string; properties?: { description?: string } };
type TfChoice = { id: string; ref?: string; label: string; attachment?: TfAttachment };
type TfField = {
  id: string;
  ref?: string;
  title?: string;
  type: string;
  properties?: Record<string, unknown> & {
    description?: string;
    choices?: TfChoice[];
    fields?: TfField[];
    labels?: { left?: string; center?: string; right?: string };
  };
  validations?: { required?: boolean; max_length?: number; min_value?: number; max_value?: number };
  attachment?: TfAttachment;
  layout?: { type?: string; placement?: string; attachment?: TfAttachment };
};
type TfScreen = {
  ref?: string;
  title?: string;
  properties?: {
    description?: string;
    button_text?: string;
    show_button?: boolean;
    button_mode?: string;
    redirect_url?: string;
  };
  attachment?: TfAttachment;
};
type TfVar = { type: string; value: unknown };
type TfCondition = { op: string; vars: (TfVar | TfCondition)[] };
type TfLogic = {
  type: string;
  ref: string;
  actions: { action: string; details?: { to?: { type: string; value: string } }; condition: TfCondition }[];
};
export type TypeformForm = {
  id: string;
  title?: string;
  fields?: TfField[];
  welcome_screens?: TfScreen[];
  thankyou_screens?: TfScreen[];
  logic?: TfLogic[];
  hidden?: string[];
  settings?: { show_progress_bar?: boolean };
  theme?: { href?: string };
};
export type TypeformTheme = {
  colors?: { question?: string; answer?: string; button?: string; button_content?: string; background?: string };
  background?: { href?: string; brightness?: number };
  rounded_corners?: string;
  fields?: { alignment?: string };
};

export type ImportResult = {
  definition: FormDefinition;
  imported: number;
  /** Human-readable notes about what didn't carry over. */
  skipped: string[];
};

/* ------------------------------------------------------------- fetching */

/** Accepts a share link (…typeform.com/to/ID), an admin link (…/form/ID/…) or a bare ID. */
export function parseTypeformId(input: string): string | null {
  const s = input.trim();
  const m = s.match(/typeform\.com\/to\/([A-Za-z0-9]{4,16})/) ?? s.match(/typeform\.com\/form\/([A-Za-z0-9]{4,16})/);
  if (m) return m[1];
  return /^[A-Za-z0-9]{6,16}$/.test(s) ? s : null;
}

export class ImportError extends Error {}

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new ImportError(String(res.status));
  return res.json();
}

export async function fetchTypeform(id: string): Promise<{ form: TypeformForm; theme: TypeformTheme | null }> {
  let form: TypeformForm;
  try {
    form = (await getJson(`https://api.typeform.com/forms/${encodeURIComponent(id)}`)) as TypeformForm;
  } catch (e) {
    if (e instanceof ImportError && (e.message === "404" || e.message === "401" || e.message === "403")) {
      throw new ImportError("We couldn't open that Typeform. Make sure it's published and the link works in a private window.");
    }
    throw new ImportError("Typeform didn't respond. Try again in a moment.");
  }
  if (!form || !Array.isArray(form.fields)) throw new ImportError("That link didn't return a Typeform form.");
  let theme: TypeformTheme | null = null;
  const href = form.theme?.href;
  if (href && href.startsWith("https://api.typeform.com/themes/")) {
    theme = (await getJson(href).catch(() => null)) as TypeformTheme | null;
  }
  return { form, theme };
}

/* ------------------------------------------------------------- mapping */

const SIMPLE: Record<string, FieldType> = {
  short_text: "short_text",
  long_text: "long_text",
  email: "email",
  phone_number: "phone",
  website: "url",
  number: "number",
  multiple_choice: "multiple_choice",
  checkbox: "multiple_choice",
  picture_choice: "picture_choice",
  dropdown: "dropdown",
  yes_no: "yes_no",
  rating: "rating",
  opinion_scale: "opinion_scale",
  nps: "nps",
  date: "date",
  legal: "legal",
  statement: "statement",
};

const UNSUPPORTED_LABEL: Record<string, string> = {
  file_upload: "file upload",
  payment: "payment",
  matrix: "matrix",
  ranking: "ranking",
  calendly: "Calendly",
  contact_info: "contact info",
  address: "address",
  signature: "signature",
};

function attachmentOf(f: { attachment?: TfAttachment; layout?: TfField["layout"] }): Attachment | undefined {
  const a = f.layout?.attachment ?? f.attachment;
  if (!a?.href || (a.type && a.type !== "image")) return undefined;
  const placement = f.layout?.placement;
  const layout =
    f.layout?.type === "wallpaper"
      ? "wallpaper"
      : f.layout?.type === "split"
        ? placement === "left"
          ? "split-left"
          : "split-right"
        : "stack";
  return { url: a.href, layout, alt: a.properties?.description };
}

const hex = (c: string | undefined, fallback: string) => (c && /^#[0-9a-f]{3,8}$/i.test(c) ? c : fallback);

function themeOf(t: TypeformTheme | null): Theme {
  const base = presetTheme("paper");
  if (!t?.colors) return base;
  const c = t.colors;
  return {
    ...base,
    preset: undefined,
    background: hex(c.background, base.background),
    question: hex(c.question, base.question),
    answer: hex(c.answer, base.answer),
    button: hex(c.button, base.button),
    buttonText: hex(c.button_content, base.buttonText),
    radius: t.rounded_corners === "none" ? "none" : t.rounded_corners === "large" ? "large" : "small",
    align: t.fields?.alignment === "center" ? "center" : "left",
    ...(t.background?.href
      ? { backgroundImage: t.background.href, backgroundOverlay: Math.min(0.8, Math.abs(t.background.brightness ?? 0) + 0.2) }
      : {}),
  };
}

export function typeformToFormloom(form: TypeformForm, theme: TypeformTheme | null): ImportResult {
  const skipped = new Map<string, number>();
  const skip = (what: string) => skipped.set(what, (skipped.get(what) ?? 0) + 1);

  const fields: Field[] = [];
  /** Typeform ref (and id) → Formloom field id. Groups map to their last child. */
  const refMap = new Map<string, string>();
  const register = (tf: TfField, id: string) => {
    refMap.set(tf.id, id);
    if (tf.ref) refMap.set(tf.ref, id);
  };

  const pending: { field: Field; raw: TfField }[] = [];

  const walk = (list: TfField[]) => {
    for (const tf of list) {
      if (tf.type === "group" || tf.type === "inline_group") {
        if (tf.title?.trim()) {
          const field: Field = {
            id: `f_${tf.id}`,
            type: "statement",
            title: tf.title,
            description: tf.properties?.description,
            required: false,
            properties: defaultProperties("statement"),
          };
          fields.push(field);
          pending.push({ field, raw: tf });
          register(tf, field.id);
        }
        walk(tf.properties?.fields ?? []);
        const last = fields[fields.length - 1];
        if (last) register(tf, last.id);
        continue;
      }
      const type = SIMPLE[tf.type];
      if (!type) {
        skip(UNSUPPORTED_LABEL[tf.type] ?? tf.type.replace(/_/g, " "));
        continue;
      }
      const p = tf.properties ?? {};
      const props = defaultProperties(type);
      if (p.choices && (type === "multiple_choice" || type === "picture_choice" || type === "dropdown")) {
        props.choices = p.choices.map((c) => ({
          id: c.ref ?? c.id,
          label: c.label,
          ...(type === "picture_choice" && c.attachment?.href ? { imageUrl: c.attachment.href } : {}),
        }));
        if (type !== "dropdown") {
          props.allowMultiple = Boolean(p.allow_multiple_selection);
          props.randomize = Boolean(p.randomize);
        }
        if (type === "multiple_choice") props.allowOther = Boolean(p.allow_other_choice);
        if (tf.type === "checkbox") props.allowMultiple = true;
      }
      if (type === "rating") {
        props.steps = Number(p.steps) || 5;
        props.shape = p.shape === "heart" ? "heart" : p.shape === "star" ? "star" : "circle";
      }
      if (type === "opinion_scale" || type === "nps") {
        if (type === "opinion_scale") {
          props.steps = Number(p.steps) || 10;
          props.start = p.start_at_one === false ? 0 : 1;
          props.labelCenter = p.labels?.center ?? "";
        }
        props.labelLeft = p.labels?.left ?? props.labelLeft ?? "";
        props.labelRight = p.labels?.right ?? props.labelRight ?? "";
      }
      if (type === "date") {
        const s = String(p.structure ?? "MMDDYYYY");
        props.dateFormat = s.startsWith("DD") ? "DMY" : s.startsWith("YYYY") ? "YMD" : "MDY";
      }
      if (type === "statement" && typeof p.button_text === "string") props.buttonText = p.button_text;
      if (type === "long_text" || type === "short_text") {
        if (tf.validations?.max_length) props.maxLength = tf.validations.max_length;
      }
      if (type === "number") {
        if (tf.validations?.min_value !== undefined) props.min = tf.validations.min_value;
        if (tf.validations?.max_value !== undefined) props.max = tf.validations.max_value;
      }
      const field: Field = {
        id: `f_${tf.id}`,
        type,
        title: tf.title ?? "",
        description: typeof p.description === "string" ? p.description : undefined,
        required: type === "statement" ? false : Boolean(tf.validations?.required),
        properties: props,
        attachment: attachmentOf(tf),
      };
      fields.push(field);
      pending.push({ field, raw: tf });
      register(tf, field.id);
    }
  };
  walk(form.fields ?? []);

  // Endings (skip Typeform's own default "create your own typeform" screen).
  const endingMap = new Map<string, string>();
  const endings: Ending[] = [];
  for (const s of form.thankyou_screens ?? []) {
    if (s.ref === "default_tys") continue;
    const p = s.properties ?? {};
    const id = `end_${endings.length + 1}`;
    if (s.ref) endingMap.set(s.ref, id);
    endings.push({
      id,
      title: s.title?.trim() || "Thanks!",
      description: p.description || undefined,
      ...(p.show_button && p.button_mode === "redirect" && p.redirect_url
        ? { buttonText: p.button_text || "Continue", buttonUrl: p.redirect_url }
        : {}),
      attachment: attachmentOf(s),
    });
  }
  if (!endings.length) endings.push(defaultEnding());
  const fallbackEnding = endings[0].id;
  for (const s of form.thankyou_screens ?? []) if (s.ref === "default_tys") endingMap.set(s.ref, fallbackEnding);

  // Recall: {{field:ref}} → {{field:newId}}; drop Typeform-only variables.
  const recall = (text: string | undefined) =>
    text
      ?.replace(/\{\{field:([^}]+)\}\}/g, (all, ref: string) => (refMap.has(ref) ? `{{field:${refMap.get(ref)}}}` : ""))
      .replace(/\{\{var:[^}]+\}\}/g, "");
  for (const f of fields) {
    f.title = recall(f.title) ?? "";
    f.description = recall(f.description);
  }
  for (const e of endings) {
    e.title = recall(e.title) ?? e.title;
    e.description = recall(e.description);
  }

  // Logic jumps.
  const OPS: Record<string, Condition["op"]> = {
    is: "is",
    equal: "is",
    is_not: "is_not",
    not_equal: "is_not",
    contains: "contains",
    begins_with: "contains",
    ends_with: "contains",
    not_contains: "not_contains",
    greater_than: "gt",
    greater_equal_than: "gt",
    lower_than: "lt",
    lower_equal_than: "lt",
  };
  const simple = (c: TfCondition): Condition | null => {
    const op = OPS[c.op];
    const [a, b] = c.vars as TfVar[];
    if (!op || a?.type !== "field" || !b) return null;
    const fieldId = refMap.get(String(a.value));
    if (!fieldId) return null;
    let value: string;
    if (typeof b.value === "boolean") value = b.value ? "yes" : "no";
    else value = String(b.value);
    if (typeof b.value === "number" && (c.op === "greater_equal_than" || c.op === "lower_equal_than")) {
      value = String(c.op === "greater_equal_than" ? b.value - 1 : b.value + 1);
    }
    return { fieldId, op, value };
  };
  let logicSkipped = 0;
  for (const block of form.logic ?? []) {
    if (block.type !== "field") continue;
    const owner = fields.find((f) => f.id === refMap.get(block.ref));
    if (!owner) continue;
    for (const action of block.actions ?? []) {
      if (action.action !== "jump") continue;
      const to = action.details?.to;
      const target = to ? (to.type === "thankyou" ? endingMap.get(to.value) : refMap.get(to.value)) : undefined;
      if (!target) {
        logicSkipped++;
        continue;
      }
      const cond = action.condition;
      if (cond.op === "always") {
        owner.fallbackTo = target;
        continue;
      }
      let rule: LogicRule | null = null;
      if (cond.op === "and" || cond.op === "or") {
        const parts = (cond.vars as TfCondition[]).map(simple);
        if (parts.every(Boolean)) rule = { id: `r_${owner.logic?.length ?? 0}_${owner.id}`, combinator: cond.op, conditions: parts as Condition[], to: target };
      } else {
        const one = simple(cond);
        if (one) rule = { id: `r_${owner.logic?.length ?? 0}_${owner.id}`, combinator: "and", conditions: [one], to: target };
      }
      if (rule) (owner.logic ??= []).push(rule);
      else logicSkipped++;
    }
  }
  if (logicSkipped) skipped.set("logic rule", logicSkipped);
  if ((form.logic ?? []).some((b) => b.actions?.some((a) => a.action !== "jump"))) skipped.set("scoring/calculations", 1);

  const welcome = form.welcome_screens?.[0];
  const definition: FormDefinition = {
    title: form.title?.trim() || "Imported form",
    welcome: welcome
      ? {
          enabled: true,
          title: recall(welcome.title) || "Welcome",
          description: welcome.properties?.description,
          buttonText: welcome.properties?.button_text || "Start",
          attachment: attachmentOf(welcome),
        }
      : { enabled: false, title: "", buttonText: "Start" },
    fields,
    endings,
    theme: themeOf(theme),
    settings: {
      ...defaultSettings(),
      showProgress: form.settings?.show_progress_bar ?? true,
      hiddenFields: (form.hidden ?? []).filter((h) => /^[a-z0-9_]+$/i.test(h)),
    },
  };

  return {
    definition,
    imported: fields.length,
    skipped: [...skipped.entries()].map(([what, n]) => (n > 1 ? `${n} × ${what}` : what)),
  };
}

export async function importTypeform(input: string): Promise<ImportResult> {
  const id = parseTypeformId(input);
  if (!id) throw new ImportError("Paste a Typeform link like https://yourname.typeform.com/to/AbCd12");
  const { form, theme } = await fetchTypeform(id);
  const result = typeformToFormloom(form, theme);
  if (!result.imported) throw new ImportError("That Typeform has no questions we can import.");
  return result;
}
