## 2026-02-10 - Inquiry Form Accessibility & Interaction
**Learning:** The public inquiry form (`views/contact/inquiry.html`) was completely inaccessible to keyboard users (link-based submission) and lacked any feedback during submission, which is critical for a contact form.
**Action:** Replace `<a>` with `<button type="submit">`, add hidden labels for screen readers, and implement a loading state during form submission. Apply similar patterns to other forms if encountered.

## 2023-10-27 - Pseudo-Button Replacement with Semantic Tags
**Learning:** Found several links acting as pseudo-buttons (e.g., `<a href="javascript:save();">`) in `.btn_area` containers across multiple templates (`notice-write.html`, `casestudy-write.html`, etc.). These lack proper semantic meaning and keyboard focus behavior compared to native `<button>` tags.
**Action:** Replaced pseudo-button `<a>` tags with `<button type="button" onclick="...">` in the templates. Added corresponding CSS selectors (e.g., `.btn_area button`, `.btn_area > span > button`) to `public/css/sub.css` and `public/css/sub_en.css` to maintain visual parity with existing `<a>` tag styles while restoring accessibility and semantics.
