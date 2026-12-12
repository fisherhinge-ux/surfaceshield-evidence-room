(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __toCommonJS = (from) => {
    var entry = (__moduleCache ??= new WeakMap).get(from), desc;
    if (entry)
      return entry;
    entry = __defProp({}, "__esModule", { value: true });
    if (from && typeof from === "object" || typeof from === "function") {
      for (var key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(entry, key))
          __defProp(entry, key, {
            get: __accessProp.bind(from, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    __moduleCache.set(from, entry);
    return entry;
  };
  var __moduleCache;
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // room.ts
  var exports_room = {};
  __export(exports_room, {
    evidenceBlock: () => evidenceBlock,
    findings: () => findings,
    render: () => render
  });
  var findings = [
    {
      id: "F-01",
      evidence: "EV-014",
      title: "Invoice privacy",
      severity: "High",
      request: "View invoice 2048 · Tenant B · billing.example",
      response: "Visible · invoice 2048 · amount [redacted]",
      negative: "Tenant A member → Tenant B invoice · denied, no billing data returned.",
      positive: "Tenant A member → own invoice · allowed, correct company shown.",
      rationale: "High because confidential terms cross an organization boundary. The example establishes one disclosure, with no evidence of wider access.",
      asset: "Billing API",
      actor: "Tenant A",
      role: "Account member",
      target: "Tenant B",
      record: "Invoice 2048",
      question: "Can a member see another company’s invoice?",
      expected: "Keep Tenant B’s invoice private while Tenant A can read its own invoices.",
      observed: "The sample member sees an invoice belonging to a different company.",
      impact: "Another customer could see negotiated prices and billing details. This crosses a customer confidentiality boundary.",
      decision: "Hold the invoice release until the cross-company check passes.",
      owner: "Billing engineering",
      control: "Tenant separation",
      fix: "Enforce account membership for every invoice decision in the billing service.",
      retest: "Tenant B’s invoice stays hidden. The same member can still view Tenant A’s invoice.",
      denied: "Invoice hidden",
      allowed: "Invoice visible",
      regression: "Own invoice visible"
    },
    {
      id: "F-02",
      evidence: "EV-019",
      title: "Export permissions",
      severity: "Medium",
      request: "Export billing history · Tenant A · portal.example",
      response: "Delivered · export preview · rows [redacted]",
      negative: "Read-only member → full export · denied, no file issued.",
      positive: "Finance manager → same company export · allowed, authorized rows only.",
      rationale: "Medium because the export exceeds viewing rights within one organization. The scenario shows no access across companies.",
      asset: "Portal exports",
      actor: "Tenant A",
      role: "Read-only member",
      target: "Tenant A",
      record: "Billing export",
      question: "Can a viewer export the full billing history?",
      expected: "Only finance managers may download a full billing export.",
      observed: "A read-only member receives the simulated billing export.",
      impact: "A staff member could take financial history outside the portal. Exposure is limited to the same company.",
      decision: "Restrict bulk exports before enabling them for more teams.",
      owner: "Reporting engineering",
      control: "Role restrictions",
      fix: "Apply the finance-manager permission consistently when creating and delivering exports.",
      retest: "The viewer cannot export. A finance manager can still download the approved file.",
      denied: "Export blocked",
      allowed: "Export delivered",
      regression: "Manager export available"
    }
  ];
  function evidenceBlock(x, after) {
    return `<h3>Original evidence · ${x.evidence}</h3>
  <p>Synthetic decision record · ${x.actor} / ${x.role}</p>
  <pre>Request   ${x.request}
Response  ${x.response}</pre>
  <p><b>Expected</b> · ${x.expected}</p><p><b>Observed</b> · ${x.observed}</p>
  <p><b>${x.severity}</b> · ${x.rationale}</p>
  <h3>${x.owner} · remediation</h3><p>${x.fix}</p>
  <h3>${after ? "Simulated retest passed" : "Retest acceptance criteria"} · RT-${x.evidence.slice(3)}</h3>
  <p><b>Negative check</b> · ${x.negative}</p><p><b>Positive check</b> · ${x.positive}</p>
  ${after ? "<p>Simulated result · " + x.retest + "</p>" : ""}`;
  }
  var roles = ["Management", "Security", "Developer"];
  var scope = `<section class="sheet"><div class="kicker">ENGAGEMENT BOUNDARIES</div>
<h2>Customer billing &amp; exports</h2><p>Written authorization must name the systems, permitted actions, time window and stop contact before any real assessment. This example assumes two fictional companies and synthetic staging accounts.</p>
<div class="map"><strong>Tenant A + B roles</strong><span>→</span><strong>portal.example</strong><span>→</span><strong>billing.example</strong></div>
<h3>Coverage</h3><div id="coverage"></div>
<p>Production, payment providers, mobile clients and real customer records are excluded. No production permission is implied.</p>
<h3>Evidence handling</h3><p>Agree who may see each artifact and when it will be deleted. Retain the minimum redacted record, link it to a finding and keep the initial result alongside the retest. All evidence here is synthetic.</p></section>`;
  function render(selected, fixed, role, view) {
    const f = findings[selected];
    const after = fixed[selected];
    const open = findings.filter((_, i) => !fixed[i]);
    const status = (i) => fixed[i] ? "Retest passed" : "Open";
    const summary = `<strong>${open.length} open</strong><span>${open.filter((x) => x.severity === "High").length} high</span><span>${open.filter((x) => x.severity === "Medium").length} medium</span><span>${fixed.filter(Boolean).length} retested</span><span>1 untested</span>`;
    const row = (label, value) => `<div class="row"><b>${label}</b><span>${value}</span></div>`;
    const coverage = findings.map((x, i) => row(x.id + " · " + x.control, fixed[i] ? "Passed in simulated retest" : "Finding validated in simulation")).join("") + row("C-03 · Own invoice access", "Passed in simulation") + row("C-04 · Scheduled exports", "Not tested");
    const boundary = scope.replace('<div id="coverage"></div>', coverage);
    function reportSection(i, audience) {
      const x = findings[i];
      const result = fixed[i] ? x.retest : x.observed;
      const detail = [
        row("Business impact", x.impact) + row("Decision", fixed[i] ? "Review residual scope before release." : x.decision),
        row("Evidence", x.evidence + " · " + x.asset + " · " + x.role + " → " + x.record) + row("Control", x.control) + row("Expected", x.expected) + row("Initial observation", x.observed) + row("Severity rationale", x.impact),
        row("Owner", x.owner) + row("Remediation", x.fix) + row("Acceptance criteria", x.retest)
      ][audience];
      return `<article><div class="kicker">${x.id} · ${x.severity} initial severity · ${status(i)}</div><h3>${x.title}</h3>${detail}${fixed[i] ? row("Simulated retest", result) : ""}</article>`;
    }
    const limitation = "Scheduled exports remain untested. A passing retest covers only the stated examples.";
    const decision = open[0]?.decision ?? "Both selected controls passed their simulated retests. Review remaining coverage before release.";
    const report = (print) => `<section class="sheet"><div class="kicker">LEDGERLY · SAMPLE ASSESSMENT</div><h2>Release decision</h2><p>${decision}</p>
    ${print ? "" : `<div class="toggle" role="group" aria-label="Report audience">${roles.map((r, i) => `<button data-role="${i}" aria-pressed="${i === role}">${r}</button>`).join("")}</div>`}
    ${roles.map((r, i) => print || role === i ? `<h3>${r} view</h3>${findings.map((_, j) => reportSection(j, i)).join("")}` : "").join("")}
    <p>${limitation}</p></section>`;
    const evidence = `<div class="workspace"><aside><h2>Findings <small>${findings.length}</small></h2>
  ${findings.map((x, i) => `<button class="item" data-select="${i}" aria-pressed="${i === selected}"><span class="code">${x.id}</span><b>${x.title}</b><span class="pill ${fixed[i] ? "green" : i ? "amber" : "red"}">${fixed[i] ? "Retest passed" : x.severity + " · Open"}</span></button>`).join("")}
  <div class="recommend"><div class="kicker">RELEASE DECISION</div><p>${decision}</p><button class="link" data-view="report">Read the report →</button></div></aside>
  <section class="panel"><div class="top"><div class="kicker">${f.id} &nbsp; / &nbsp; ${f.asset} &nbsp; / &nbsp; ${f.evidence}</div><h2>${f.question}</h2></div>
  <div class="diagram"><div class="toolbar"><strong>Simulated access</strong><div class="toggle">${["Before fix", "After fix"].map((x, i) => `<button data-fixed="${i}" aria-pressed="${after === Boolean(i)}">${x}</button>`).join("")}</div></div>
  <div class="flow ${after ? "safe" : ""}"><div class="node"><div class="person"></div><b>${f.actor}</b><small>${f.role}</small></div>
  <div class="route"><div class="symbol">${after ? "✓" : "!"}</div><strong>${after ? f.denied : f.allowed}</strong></div>
  <div class="node"><div class="paper"></div><b>${f.target}</b><small>${f.record}</small></div></div>
  <div class="caption">${after ? "✓ Regression passed · " + f.regression : "Expected decision · " + f.denied}</div></div>
  <div class="detail">${row(after ? "Retest result" : "Observed", after ? f.retest : f.observed)}${row("Business impact", f.impact)}${row("Recommended fix", f.fix)}
  <details><summary>Technical evidence · ${f.evidence}</summary>${evidenceBlock(f, after)}</details>
  <p class="note">${after ? limitation : "Select After fix to simulate the retest for this finding."}</p></div></section></div>`;
    return { summary, body: view === "scope" ? boundary : view === "report" ? report(false) : evidence, print: report(true) + boundary };
  }
  if (typeof document !== "undefined") {
    let draw = function() {
      const result = render(selected, fixed, role, view);
      get("summary").innerHTML = result.summary;
      get("content").innerHTML = result.body;
      get("print").innerHTML = result.print;
      document.querySelectorAll("nav button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    };
    const fixed = findings.map(() => false);
    let selected = 0, role = 0, view = "evidence";
    const get = (id) => document.getElementById(id);
    document.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button)
        return;
      const data = button.dataset;
      if ("print" in data)
        return window.print();
      if ("reset" in data) {
        fixed.fill(false);
        selected = role = 0;
        view = "evidence";
      }
      if (data.view)
        view = data.view;
      if (data.role !== undefined)
        role = Number(data.role);
      if (data.select !== undefined)
        selected = Number(data.select);
      if (data.fixed !== undefined)
        fixed[selected] = data.fixed === "1";
      const expanded = data.fixed !== undefined && document.querySelector("details")?.open;
      draw();
      if (expanded)
        document.querySelector("details").open = true;
      if (data.view)
        document.querySelector(`nav [data-view="${view}"]`)?.focus();
      else if (!button.isConnected) {
        const key = Object.keys(data)[0];
        document.querySelector(`[data-${key}="${data[key]}"]`)?.focus({ preventScroll: true });
      }
    });
    draw();
  }
})();
