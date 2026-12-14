<script setup lang="ts">
usePageMeta({
  title: 'FormKindle privacy policy',
  description: 'How FormKindle processes form data locally, stores preferences, supports undo, and protects your privacy.',
  type: 'article',
})
</script>

<template>
  <article class="page">
    <header class="on-cobalt band">
      <div class="wrap pt-10 pb-16 lg:pt-14 lg:pb-20">
        <p class="chip">
          FormKindle
        </p>
        <h1 class="display mt-5 text-[clamp(2.25rem,1.4rem+3vw,3.875rem)] text-cream">
          Privacy policy
        </h1>
        <p class="mt-5 text-[1rem] text-on-cobalt-muted">
          Last updated: <time datetime="2026-11-24">24 November 2026</time>
        </p>
      </div>
      <svg
        class="edge"
        viewBox="0 0 1440 24"
        preserveAspectRatio="xMinYMax slice"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M0 24V13l38-4 41 6 52-7 47 5 61-6 39 7 58-5 44 3 67-7 49 6 36-3 63 5 55-6 42 4 71-5 38 6 57-7 46 5 64-3 41 4 59-6 48 7 53-5 39 3 62-6 44 5 51-4 47 6 39-3 33 2V24Z" />
      </svg>
    </header>

    <div class="wrap pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div class="max-w-[42rem]">
      <div class="policy-copy text-[1.0625rem] leading-[1.7]">
        <p>This policy covers the FormKindle Chrome extension, developed by Bereket Abera. FormKindle generates synthetic data for development and QA forms. The extension has no account system, backend service, advertising, analytics, or telemetry.</p>

        <section aria-labelledby="local-processing">
          <h2 id="local-processing">Information processed on your device</h2>
          <p>FormKindle inspects page structure, field labels, accessible names, language hints, and control states to determine which fill actions are available. Language detection uses a limited sample of non-editable page text and Chrome's local language detection. FormKindle checks whether eligible controls already contain values when preparing its context menus. When you request a fill, it uses eligible existing values to preserve entered information, keep related values consistent, and support undo.</p>
          <p>Such values may include names, contact details, and other website content. Eligible existing fields may contain postal addresses, including city, region, and country, or draft messages entered into a website's forms. FormKindle processes this information locally to preserve content, keep related samples consistent, and support undo. It does not request device GPS location, determine your location from an IP address, or connect to email or chat services to retrieve messages.</p>
          <p>Test-password filling is optional and off by default; enabling it allows existing password-field values to be held locally for undo. Synthetic test passwords are not intended for real accounts.</p>
          <p>FormKindle responds to pointer, focus, right-click, input, and change events to resolve the target and preserve later edits during undo. It does not record mouse coordinates, log keystrokes, monitor network traffic, or build an interaction history, browsing history, or behavioral profile. Recognized sensitive fields such as payment, one-time-code, and government identifier controls are excluded from filling and value snapshots. Password fields are excluded unless you enable test passwords. Context matching is heuristic, so an ordinary editable field may contain information its label does not identify.</p>
        </section>

        <section aria-labelledby="storage-retention">
          <h2 id="storage-retention">Storage and retention</h2>
          <p>Language, overwrite, confirmation-checkbox, and test-password preferences are saved in Chrome's local extension storage. Transaction and frame identifiers are kept in session storage to coordinate undo across frames. Form values are not written to extension storage.</p>
          <p>Original and generated values used for the latest undo transaction remain in the page's content-script memory. Undo state is cleared when the document unloads or a later successful fill replaces it. To reduce repeats, a per-control cache holds hashes of up to six recent generated samples and the latest short generated value during the document's lifetime. This cache is not persisted to disk by the extension. Uninstalling FormKindle removes its saved extension preferences.</p>
        </section>

        <section aria-labelledby="sharing-network">
          <h2 id="sharing-network">Sharing and network use</h2>
          <p>FormKindle does not transmit page text, form values, passwords, generated samples, or browsing activity to the developer or an external service. It does not sell user data or use it for advertising, creditworthiness, or lending decisions. All extension code and sample data are bundled locally. Chrome's extension installation, updates, and Web Store operate under Google's own policies.</p>
        </section>

        <section aria-labelledby="limited-use">
          <h2 id="limited-use">Limited Use</h2>
          <p>FormKindle's use of information complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.</p>
        </section>

        <section aria-labelledby="your-controls">
          <h2 id="your-controls">Your controls</h2>
          <p>You choose when to fill a field, form, or page. Existing values are preserved by default; overwrite and test-password features are optional. You can undo the latest fill, restrict the extension's site access in Chrome, disable file URL access, disable the extension, or uninstall it. FormKindle never submits forms. The host page's own input/change handlers can still process inserted values, and that website's privacy practices apply to those actions.</p>
        </section>

        <section aria-labelledby="changes-contact">
          <h2 id="changes-contact">Changes and contact</h2>
          <p>This policy will be updated when the extension's data practices change. The date above identifies the latest revision.</p>
          <p>Public developer contact: <a href="mailto:bereket5042@gmail.com">bereket5042@gmail.com</a>.</p>
        </section>
      </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.page {
  overflow-x: clip;
}
.band {
  position: relative;
}
.chip {
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  padding: 0.3rem 1rem;
  border-radius: 0.45rem;
  background: var(--sun);
  color: var(--navy);
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.2;
  box-shadow: 0 6px 14px rgb(8 16 80 / 0.28);
  rotate: -2deg;
}
/* A torn paper edge where the reading area starts. */
.edge {
  position: absolute;
  inset-inline: 0;
  bottom: -1px;
  display: block;
  width: 100%;
  height: 1.5rem;
}
.edge path {
  fill: var(--paper);
}

/* Long-form reading in Literata, headings in Jost. */
.policy-copy {
  font-family: var(--font-serif);
}
.policy-copy section {
  margin-top: 2.5rem;
}

.policy-copy h2 {
  margin-bottom: 0.75rem;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.012em;
}

.policy-copy p + p {
  margin-top: 1rem;
}
</style>
