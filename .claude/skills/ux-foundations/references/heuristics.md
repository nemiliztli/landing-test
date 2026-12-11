# The 10 heuristics · reference

For each heuristic: what it is, where it shows up, questions to detect it, a «don't / do» example and the base fix prompt.

---

## 01 · Visibility of system status

**What it is:** people using the product silently wonder: did it work?, is it loading?, where am I? The interface should answer before they have to guess, with the right feedback, in the right place and at the right time.

**Where it shows up:**
- What's happening: spinners, progress bars, skeletons.
- What just happened: confirmations, toasts, buttons that change state.
- Where I am: active navigation, breadcrumbs, steps in a flow.
- What's next: «Step 2 of 4», estimated time, connection status.

**How to detect it:**
- If an action takes longer than one second, is a loading state shown?
- After saving, sending or deleting, is there something that confirms the result?

**Example:** ✕ You tap «Upload» and nothing changes: is it uploading? ✓ A bar shows the progress and how much is left, and the button is disabled so the file isn't uploaded twice.

**Base prompt:**
> Review this screen and find the actions that don't give feedback. Add a loading state if they take longer than 1 second, disable the button while it's processing and show a success or error message when it finishes.

---

## 02 · Match between the system and the real world

**What it is:** the interface should speak the language of the people who use it, not the team's or the database's. Words, icons and an order people already know.

**Where it shows up:**
- Words: labels, buttons and messages without technical terms or internal names.
- Icons: cart, trash can, magnifying glass; symbols people already understand.
- Formats: dates, currencies and units as they're used in the user's country.
- Order: steps in the task's natural sequence.

**How to detect it:**
- Does any text use internal or database terms?
- Would someone new understand every button without an explanation?

**Example:** ✕ «Order #4821 · SKU A-220 · PENDING_FULFILLMENT». ✓ «Your order · Arrives Thursday · On its way».

**Base prompt:**
> Review the text in this interface and replace any technical term, status code or internal name with words an ordinary person would use. Keep the text short and show dates and currencies in the local format.

---

## 03 · User control and freedom

**What it is:** people make mistakes or change their minds halfway through. There should be a clear way out to undo, cancel or go back, without punishing them for exploring.

**Where it shows up:**
- Undo: after deleting, archiving or moving something.
- Cancel: in modals, forms and long processes.
- Go back: return to the previous step without losing what was already filled in.
- Exit: close a flow at any moment, without getting stuck.

**How to detect it:**
- Can every important action be undone or canceled?
- Can the user leave any flow without losing their progress?

**Example:** ✕ A «Deleted» toast with no option to revert. ✓ «Deleted · Undo»: one tap and everything goes back to how it was.

**Base prompt:**
> Review this interface and find the actions that can't be reverted. Add "Undo" after deleting or archiving, a cancel button in modals and processes, and keep the user's progress when they go back to a previous step.

---

## 04 · Consistency and standards

**What it is:** if something looks the same, it should work the same. The same names, colors and positions for the same actions throughout the product, respecting the conventions of other apps.

**Where it shows up:**
- Names: the same action is called the same everywhere.
- Styles: buttons with the same level of importance look the same.
- Positions: primary actions always go in the same place.
- Conventions: the logo goes to the home page and the «X» closes.

**How to detect it:**
- Does the same action have the same name and style on every screen?
- Do the patterns work the way people expect from other apps?

**Example:** ✕ In the same flow, «Next», «Continue» and «Proceed» in three styles (and the red one looks like it deletes something). ✓ «Continue» with the same style at every step: learned once.

**Base prompt:**
> Review these screens and list the inconsistencies: identical actions with different names, buttons of the same level with different styles and elements that change position. Propose a single name and style for each action and apply it everywhere.

---

## 05 · Error prevention

**What it is:** it's better to prevent an error than to explain it afterwards. Limit invalid options, ask for confirmation on serious actions and warn before something goes wrong.

**Where it shows up:**
- Constraints: date pickers, numeric fields, limited options.
- Live validation: flag the format while typing, not on submit.
- Confirmations: before deleting, paying or sending something irreversible.
- Defaults: safe options already selected.

**How to detect it:**
- Do forms flag the format before submitting, not after?
- Do irreversible actions ask for confirmation?

**Example:** ✕ A password field with no visible requirements: you only find out when it fails. ✓ The requirements are visible from the start and get checked off as you type.

**Base prompt:**
> Review these forms and flows and find where the user can make avoidable errors. Add validation while typing, show the requirements before they're broken, use pickers instead of free text when the format matters and ask for confirmation before irreversible actions.

---

## 06 · Recognition rather than recall

**What it is:** memory is limited. Show options, information and actions instead of forcing people to remember them from one screen to the next.

**Where it shows up:**
- Suggestions: autocomplete and recent searches.
- Visible options: menus and filters in view, not hidden.
- Context: the information needed, on the screen where it's used.
- Labels: icons accompanied by text.

**How to detect it:**
- Does the user need to remember something from a previous screen?
- Are the important options and actions in view?

**Example:** ✕ An empty search box: you have to remember how you searched yesterday. ✓ Recent searches as chips, one tap away.

**Base prompt:**
> Review this interface and find where the user has to remember information instead of seeing it. Add recent searches and autocomplete, text labels on icons, and show on screen the data needed to complete each step.

---

## 07 · Flexibility and efficiency of use

**What it is:** work for both the first-time user and the everyday user. Shortcuts and fast paths without complicating things for beginners.

**Where it shows up:**
- Shortcuts: keyboard shortcuts and gestures for frequent actions.
- Quick filters: chips for the most common searches.
- Personalization: favorites, saved views, custom settings.
- Bulk actions: select several items and act only once.

**How to detect it:**
- Do the actions repeated daily have a short path?
- Can frequent users speed up their flow?

**Example:** ✕ To see unread items you have to open the filter panel every time. ✓ «Unread · Attachments · Important» chips one tap away.

**Base prompt:**
> Analyze this interface and identify the most frequent actions. Propose keyboard shortcuts, quick filters and bulk actions for frequent users, without adding steps or complexity for new ones.

---

## 08 · Aesthetic and minimalist design

**What it is:** every element competes for attention with what really matters. Minimalist doesn't mean empty: every text, color and icon has a reason to be there. When everything shouts, nothing is heard.

**Where it shows up:**
- Hierarchy: one primary action per screen, not five.
- Content: only the information that helps people decide.
- Space: enough breathing room for each thing to be read.
- Decoration: colors, icons and ornaments only when they add something.

**How to detect it:**
- Does each screen have a single clear primary action?
- Are there elements that could be removed without anyone missing them?

**Example:** ✕ A card with four tags, two buttons and lots of text. ✓ Name, price and a single action.

**Base prompt:**
> Review this screen and propose what to remove, group or lower in hierarchy. Leave a single primary action, remove text and ornaments that don't help people decide and increase the space between blocks so what's important stands out.

---

## 09 · Help users recover from errors

**What it is:** some error always slips through. The message should say what happened and how to fix it, in simple words. «Something went wrong» leaves the user alone with the problem.

**Where it shows up:**
- What happened: a clear explanation, without technical codes.
- Where: the error next to the field or element that caused it.
- How to fix it: a concrete suggestion or action.
- Tone: without blaming or alarming the user.

**How to detect it:**
- Do error messages say what happened and how to fix it?
- Does the error appear next to where it occurred?

**Example:** ✕ «Error 422: invalid input». ✓ «The domain is missing. Example: name@email.com».

**Base prompt:**
> Review all the error messages in this interface. Rewrite them so they say what happened and how to fix it, in simple language and without technical codes. Show each error next to the field that caused it and keep what the user already typed.

---

## 10 · Help and documentation

**What it is:** ideally the product explains itself, but when help is needed, it should be where it's needed, easy to find and go straight to solving the task.

**Where it shows up:**
- Contextual help: tooltips and help icons next to whatever is confusing.
- Empty states: explain what goes there and how to get started.
- Onboarding: short guides the first time, not a manual.
- Help center: search and answers to frequently asked questions.

**How to detect it:**
- Do confusing terms or steps have help next to them?
- Can help be found without leaving the task?

**Example:** ✕ An «IBAN» field with no explanation: you have to leave the app to look it up. ✓ An info icon: «Your international bank account number: 2 country letters followed by up to 32 characters (e.g. DE89 3704 0044 0532 0130 00). You'll find it in your banking app».

**Base prompt:**
> Identify the points in this interface where a new user could get confused. Add contextual help: tooltips on difficult terms, empty states that explain how to get started and visible access to help, without interrupting those who already know how to use the product.

---

## Quick checklist

01 · Does the user always know what's happening?
02 · Does the text use the user's words, not the system's?
03 · Can every action be undone, canceled or exited?
04 · Does what looks the same work the same throughout the product?
05 · Does the interface prevent errors before they happen?
06 · Are the options in view instead of having to be memorized?
07 · Are there shortcuts for people who use the product every day?
08 · Does every element have a reason to be there?
09 · Do errors explain what happened and how to fix it?
10 · Is there help right where questions come up?
