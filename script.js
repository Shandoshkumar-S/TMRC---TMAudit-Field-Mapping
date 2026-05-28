const tmrcFields = [
  {
    id: "id",
    label: "ID",
    type: "Identifier",
    group: "System",
    description: "Unique TeamMate R&C risk record identifier.",
    keywords: ["id", "identifier", "record", "risk"],
    active: true,
  },
  {
    id: "name",
    label: "Name",
    type: "Text",
    group: "Risk profile",
    description: "Primary name for the risk.",
    keywords: ["name", "title", "risk"],
    active: true,
  },
  {
    id: "description",
    label: "Description",
    type: "Long text",
    group: "Risk profile",
    description: "Narrative description of the risk context.",
    keywords: ["description", "narrative", "risk text"],
    active: true,
  },
  {
    id: "key",
    label: "Key",
    type: "Identifier",
    group: "System",
    description: "Business key from the source system.",
    keywords: ["key", "code", "business identifier"],
    active: true,
  },
  {
    id: "notes",
    label: "Notes",
    type: "Long text",
    group: "Risk profile",
    description: "Internal notes captured on the risk.",
    keywords: ["notes", "comments", "memo"],
    active: true,
  },
  {
    id: "threat",
    label: "Threat",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Threat category linked to the risk.",
    keywords: ["threat", "category", "taxonomy", "risk"],
    active: true,
  },
  {
    id: "threat_display_name",
    label: "Threat_DisplayName",
    type: "Display text",
    group: "Risk taxonomy",
    description: "Friendly display name for the threat category.",
    keywords: ["threat", "display", "name", "category"],
    active: true,
  },
  {
    id: "asset_id",
    label: "Asset_ID",
    type: "Identifier",
    group: "Asset",
    description: "Linked asset identifier for the risk.",
    keywords: ["asset", "id", "identifier"],
    active: true,
  },
  {
    id: "asset",
    label: "Asset",
    type: "Lookup",
    group: "Asset",
    description: "Asset object linked to the risk.",
    keywords: ["asset", "lookup", "object"],
    active: true,
  },
  {
    id: "asset_display_name",
    label: "Asset_DisplayName",
    type: "Display text",
    group: "Asset",
    description: "Friendly display name for the linked asset.",
    keywords: ["asset", "display", "name"],
    active: true,
  },
  {
    id: "classification_level",
    label: "ClassificationLevel",
    type: "Rating",
    group: "Risk rating",
    description: "Classification level assigned in the source risk taxonomy.",
    keywords: ["classification", "level", "rating"],
    active: true,
  },
  {
    id: "version_key",
    label: "VersionKey",
    type: "Identifier",
    group: "System",
    description: "Version tracking key from TeamMate R&C.",
    keywords: ["version", "key", "tracking"],
    active: true,
  },
  {
    id: "guid",
    label: "Guid",
    type: "Identifier",
    group: "System",
    description: "Global unique identifier for integration traceability.",
    keywords: ["guid", "unique", "identifier"],
    active: true,
  },
  {
    id: "category",
    label: "Category",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Risk category selected in R&C.",
    keywords: ["category", "taxonomy", "risk"],
    active: true,
  },
  {
    id: "display_name",
    label: "DisplayName",
    type: "Display text",
    group: "Risk profile",
    description: "Display label shown for the source risk.",
    keywords: ["display", "name", "title", "label"],
    active: true,
  },
];

const tmauditFields = [
  {
    id: "risk_title",
    label: "Risk Title",
    type: "Text",
    group: "Risk profile",
    description: "Title used by TeamMate Audit for the risk.",
    keywords: ["risk", "title", "name"],
    active: true,
  },
  {
    id: "notes",
    label: "Notes",
    type: "Long text",
    group: "Risk profile",
    description: "Audit-side notes for the risk.",
    keywords: ["notes", "comments", "memo"],
    active: true,
  },
  {
    id: "risk_text_3",
    label: "Risk Text 3",
    type: "Long text",
    group: "Extended attributes",
    description: "Flexible text field used for client-specific risk context.",
    keywords: ["risk", "text", "context", "display"],
    active: true,
  },
  {
    id: "risk_text_4",
    label: "Risk Text 4",
    type: "Long text",
    group: "Extended attributes",
    description: "Flexible text field often used for asset identifiers.",
    keywords: ["risk", "text", "asset", "identifier"],
    active: true,
  },
  {
    id: "risk_text_5",
    label: "Risk Text 5",
    type: "Long text",
    group: "Extended attributes",
    description: "Flexible text field often used for asset display values.",
    keywords: ["risk", "text", "asset", "display"],
    active: true,
  },
  {
    id: "risk_text_6",
    label: "Risk Text 6",
    type: "Long text",
    group: "Extended attributes",
    description: "Flexible text field for object references.",
    keywords: ["risk", "text", "object", "reference"],
    active: true,
  },
  {
    id: "risk_text_7",
    label: "Risk Text 7",
    type: "Long text",
    group: "Extended attributes",
    description: "Flexible text field for system keys and trace values.",
    keywords: ["risk", "text", "key", "version", "trace"],
    active: true,
  },
  {
    id: "description",
    label: "Description",
    type: "Long text",
    group: "Risk profile",
    description: "Primary audit risk description.",
    keywords: ["description", "narrative", "risk"],
    active: true,
  },
  {
    id: "code",
    label: "Code",
    type: "Identifier",
    group: "System",
    description: "Audit-side code or record key.",
    keywords: ["code", "id", "key", "identifier"],
    active: true,
  },
  {
    id: "type",
    label: "Type",
    type: "Text",
    group: "Risk profile",
    description: "Audit risk type.",
    keywords: ["type", "classification", "level"],
    active: true,
  },
  {
    id: "risk_category_2",
    label: "RiskCategory2",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Audit risk category field.",
    keywords: ["category", "taxonomy", "risk"],
    active: true,
  },
  {
    id: "risk_category_3",
    label: "RiskCategory3",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Additional audit risk category field.",
    keywords: ["category", "taxonomy", "risk"],
    active: true,
  },
  {
    id: "risk_category_4",
    label: "RiskCategory4",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Additional audit risk category field.",
    keywords: ["category", "taxonomy", "risk", "classification"],
    active: true,
  },
  {
    id: "risk_category_5",
    label: "Risk Category 5",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Extended risk category field.",
    keywords: ["risk", "category", "threat", "taxonomy"],
    active: true,
  },
  {
    id: "risk_category_6",
    label: "Risk Category 6",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Extended risk category display field.",
    keywords: ["risk", "category", "threat", "display"],
    active: true,
  },
  {
    id: "risk_yes_no_1",
    label: "RiskYesNo1",
    type: "Boolean",
    group: "Compliance",
    description: "Audit yes or no risk flag.",
    keywords: ["risk", "yes", "no", "boolean"],
    active: true,
  },
  {
    id: "risk_yes_no_2",
    label: "RiskYesNo2",
    type: "Boolean",
    group: "Compliance",
    description: "Additional audit yes or no risk flag.",
    keywords: ["risk", "yes", "no", "boolean"],
    active: true,
  },
  {
    id: "risk_numeric_value_1",
    label: "RiskNumericValue1",
    type: "Number",
    group: "Risk rating",
    description: "Audit numeric risk value.",
    keywords: ["risk", "numeric", "number", "value"],
    active: true,
  },
  {
    id: "weight",
    label: "Weight",
    type: "Number",
    group: "Risk rating",
    description: "Weighting value used in rating calculations.",
    keywords: ["weight", "rating", "score"],
    active: true,
  },
  {
    id: "multi_1",
    label: "RiskMultiSelectCategory1",
    type: "Multi-select",
    group: "Risk taxonomy",
    description: "Multi-select taxonomy category.",
    keywords: ["risk", "multi", "select", "category"],
    active: true,
  },
  {
    id: "multi_2",
    label: "Risk MultiSelect Category 2",
    type: "Multi-select",
    group: "Risk taxonomy",
    description: "Multi-select taxonomy category.",
    keywords: ["risk", "multi", "select", "category"],
    active: true,
  },
  {
    id: "multi_3",
    label: "Risk MultiSelect Category 3",
    type: "Multi-select",
    group: "Risk taxonomy",
    description: "Multi-select taxonomy category.",
    keywords: ["risk", "multi", "select", "category"],
    active: true,
  },
  {
    id: "multi_4",
    label: "Risk MultiSelect Category 4",
    type: "Multi-select",
    group: "Risk taxonomy",
    description: "Multi-select taxonomy category.",
    keywords: ["risk", "multi", "select", "category"],
    active: true,
  },
  {
    id: "strategic",
    label: "Strategic",
    type: "Taxonomy",
    group: "Risk taxonomy",
    description: "Strategic risk classification value.",
    keywords: ["strategic", "risk", "category"],
    active: true,
  },
];

const referenceMemory = {
  id: {
    targetId: "code",
    confidence: 36,
    evidence: "16 prior Risk integrations used the source ID as the audit Code.",
  },
  key: {
    targetId: "risk_text_7",
    confidence: 42,
    evidence: "System keys are usually reviewed, then stored in Risk Text 7 for traceability.",
  },
  name: {
    targetId: "risk_title",
    confidence: 45,
    evidence: "22 prior Risk integrations mapped Name to Risk Title.",
  },
  description: {
    targetId: "description",
    confidence: 46,
    evidence: "19 prior mappings kept Description aligned with Description.",
  },
  notes: {
    targetId: "notes",
    confidence: 46,
    evidence: "14 prior mappings kept Notes aligned with Notes.",
  },
  threat: {
    targetId: "risk_category_5",
    confidence: 40,
    evidence: "11 prior taxonomy builds stored Threat in Risk Category 5.",
  },
  threat_display_name: {
    targetId: "risk_category_6",
    confidence: 39,
    evidence: "9 prior builds used Risk Category 6 for threat display labels.",
  },
  asset_id: {
    targetId: "risk_text_4",
    confidence: 56,
    evidence: "8 prior implementations stored Asset_ID in Risk Text 4.",
  },
  asset: {
    targetId: "risk_text_6",
    confidence: 38,
    evidence: "Asset lookup objects usually need review before storing the object reference.",
  },
  asset_display_name: {
    targetId: "risk_text_5",
    confidence: 55,
    evidence: "8 prior implementations stored asset display values in Risk Text 5.",
  },
  classification_level: {
    targetId: "type",
    confidence: 35,
    evidence: "7 prior mappings used Type for source classification levels.",
  },
  version_key: {
    targetId: "risk_text_7",
    confidence: 32,
    evidence: "Version keys are usually kept as audit trace text after review.",
  },
  category: {
    targetId: "risk_category_2",
    confidence: 44,
    evidence: "18 prior mappings placed Category in RiskCategory2.",
  },
  display_name: {
    targetId: "risk_text_3",
    confidence: 34,
    evidence: "DisplayName varies by client and is usually reviewed before mapping.",
  },
};

const synonymMap = {
  id: ["identifier", "code", "key"],
  identifier: ["id", "code", "key"],
  key: ["id", "code", "identifier"],
  code: ["id", "identifier", "key"],
  name: ["title", "display", "label"],
  title: ["name", "display", "label"],
  display: ["name", "title", "label"],
  description: ["narrative", "text"],
  notes: ["comments", "memo"],
  category: ["taxonomy", "classification"],
  classification: ["category", "rating", "level"],
  level: ["rating", "classification"],
  rating: ["level", "classification", "score"],
  threat: ["risk", "category", "taxonomy"],
  asset: ["object", "reference"],
  text: ["description", "narrative"],
};

const AUTO_THRESHOLD = 72;
const REVIEW_THRESHOLD = 50;
const validationRules = [
  "Type compatibility",
  "Taxonomy intent",
  "Identifier preservation",
  "Text field capacity",
  "Duplicate target detection",
  "Manual override protection",
];

let mappings = buildInitialMappings();
let draggedRowId = null;
let toastTimer = null;
let aiRun = createEmptyRun();
let selectedFieldRef = { type: "source", id: "name" };

const elements = {
  sourceFields: document.querySelector("#sourceFields"),
  targetFields: document.querySelector("#targetFields"),
  sourceSearch: document.querySelector("#sourceSearch"),
  targetSearch: document.querySelector("#targetSearch"),
  mappingRows: document.querySelector("#mappingRows"),
  mappedCount: document.querySelector("#mappedCount"),
  mappingTotal: document.querySelector("#mappingTotal"),
  sourceCount: document.querySelector("#sourceCount"),
  targetCount: document.querySelector("#targetCount"),
  configuredList: document.querySelector("#configuredList"),
  summaryCount: document.querySelector("#summaryCount"),
  saveMappings: document.querySelector("#saveMappings"),
  clearMappings: document.querySelector("#clearMappings"),
  resetDemo: document.querySelector("#resetDemo"),
  dropNewRow: document.querySelector("#dropNewRow"),
  aiSync: document.querySelector("#aiSync"),
  aiRunState: document.querySelector("#aiRunState"),
  autoMappedCount: document.querySelector("#autoMappedCount"),
  manualNeededCount: document.querySelector("#manualNeededCount"),
  averageConfidence: document.querySelector("#averageConfidence"),
  aiInsights: document.querySelector("#aiInsights"),
  contextFieldCount: document.querySelector("#contextFieldCount"),
  contextReferenceCount: document.querySelector("#contextReferenceCount"),
  contextRuleCount: document.querySelector("#contextRuleCount"),
  contextReviewCount: document.querySelector("#contextReviewCount"),
  selectedFieldProfile: document.querySelector("#selectedFieldProfile"),
  profileBadge: document.querySelector("#profileBadge"),
  toast: document.querySelector("#toast"),
};

function createEmptyRun() {
  return {
    status: "ready",
    autoMapped: 0,
    manualNeeded: tmrcFields.filter((field) => field.active).length,
    averageConfidence: null,
    decisions: [],
  };
}

function buildInitialMappings() {
  return tmrcFields
    .filter((field) => field.active)
    .map((field) => ({
      id: field.id,
      sourceId: field.id,
      sourceLabel: field.label,
      sourceType: field.type,
      sourceGroup: field.group,
      sourceDescription: field.description,
      targetId: null,
      method: null,
      confidence: null,
      rationale: [],
      reference: null,
      suggested: null,
      manualOpen: false,
    }));
}

function getTargetById(id) {
  return tmauditFields.find((field) => field.id === id) || null;
}

function getSourceById(id) {
  return tmrcFields.find((field) => field.id === id) || null;
}

function getFieldByRef(ref) {
  if (!ref) {
    return null;
  }
  return ref.type === "target" ? getTargetById(ref.id) : getSourceById(ref.id);
}

function getFieldProfile(field, type) {
  const sampleValues = {
    id: ["RC-1038", "RC-2044", "RC-3188"],
    name: ["Revenue Recognition", "Vendor Access", "Data Retention"],
    description: ["Risk narrative", "Control impact", "Audit context"],
    key: ["RISK-REV-01", "RISK-SEC-14", "RISK-OPS-08"],
    notes: ["Owner comment", "Reviewer note", "Migration note"],
    threat: ["Fraud", "Security", "Availability"],
    threat_display_name: ["Fraud Exposure", "Security Event", "Service Outage"],
    asset_id: ["AST-1007", "AST-4451", "AST-9020"],
    asset: ["ERP", "Identity Provider", "Data Warehouse"],
    asset_display_name: ["SAP Finance", "Azure AD", "Snowflake"],
    classification_level: ["High", "Medium", "Low"],
    version_key: ["v14", "v15", "v16"],
    guid: ["a12f...", "b84c...", "f02d..."],
    category: ["Operational", "Financial", "Strategic"],
    display_name: ["Revenue Risk", "Access Risk", "Data Risk"],
  };

  return {
    owner: type === "target" ? "Audit Methodology" : "Risk Compliance",
    sourceSystem: type === "target" ? "TeamMate Audit" : "TeamMate R&C",
    sensitivity:
      field.type === "Identifier" || field.type === "Lookup"
        ? "Internal trace data"
        : "Business metadata",
    usage: type === "target" ? "Used in audit risk library" : "Used in R&C risk register",
    validation:
      field.type === "Identifier"
        ? "Must preserve traceability and uniqueness"
        : field.type === "Taxonomy"
          ? "Must align to configured taxonomy values"
          : `Accepts ${field.type.toLowerCase()} values`,
    samples: sampleValues[field.id] || field.keywords.slice(0, 3),
  };
}

function getUsedTargets() {
  return new Set(mappings.map((item) => item.targetId).filter(Boolean));
}

function getVisibleMappings() {
  return mappings.filter(
    (mapping) => mapping.targetId || mapping.suggested || mapping.manualOpen,
  );
}

function createChip(field, type) {
  const chip = document.createElement("button");
  const label = document.createElement("span");
  const status = document.createElement("span");

  chip.type = "button";
  chip.className = `field-chip ${type}-field`;
  chip.draggable = true;
  chip.dataset.id = field.id;
  chip.dataset.label = field.label;
  chip.dataset.type = type;
  chip.title =
    type === "target"
      ? `${field.type} - ${field.description}`
      : `${field.type} - ${field.description}`;

  label.className = "chip-name";
  label.textContent = field.label;
  status.className = "active-badge";
  status.textContent = "Active";
  chip.append(label, status);

  if (type === "target" && getUsedTargets().has(field.id)) {
    chip.classList.add("is-used");
  }

  chip.addEventListener("dragstart", (event) => {
    chip.classList.add("dragging");
    event.dataTransfer.effectAllowed = "copyMove";
    event.dataTransfer.setData(
      "application/json",
      JSON.stringify({ type, id: field.id, label: field.label }),
    );
  });

  chip.addEventListener("dragend", () => {
    chip.classList.remove("dragging");
  });

  chip.addEventListener("click", () => {
    selectedFieldRef = { type, id: field.id };
    renderFieldProfile();
  });

  return chip;
}

function renderFieldLibrary(container, fields, type, query) {
  container.innerHTML = "";
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = fields
    .filter((field) => field.active)
    .filter((field) =>
      `${field.label} ${field.type} ${field.group} ${field.description}`
        .toLowerCase()
        .includes(normalizedQuery),
    );

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-summary";
    empty.textContent = "No active fields match this filter.";
    container.append(empty);
    return;
  }

  filtered.forEach((field) => container.append(createChip(field, type)));
}

function renderMappingRows() {
  elements.mappingRows.innerHTML = "";

  getVisibleMappings().forEach((mapping) => {
    const row = document.createElement("div");
    row.className = "mapping-row";
    row.dataset.id = mapping.id;
    row.role = "row";
    row.addEventListener("click", () => {
      selectedFieldRef = { type: "source", id: mapping.sourceId };
      renderFieldProfile();
    });

    const source = document.createElement("div");
    source.className = "source-value";
    source.innerHTML = `
      <strong>${mapping.sourceType} - ${mapping.sourceDescription}</strong>
      <span>${mapping.sourceLabel}</span>
    `;

    const dropZone = document.createElement("div");
    dropZone.className = `drop-zone${mapping.targetId ? " filled" : ""}`;
    dropZone.dataset.id = mapping.id;
    dropZone.setAttribute(
      "aria-label",
      `Drop audit field target for ${mapping.sourceLabel}`,
    );

    if (mapping.targetId) {
      const target = getTargetById(mapping.targetId);
      dropZone.append(createMappedPill(target, mapping.id));
    } else {
      if (mapping.suggested) {
        dropZone.append(createSuggestionCard(mapping));
      }

      const empty = document.createElement("span");
      empty.className = "drop-empty";
      empty.textContent = mapping.suggested
        ? "Drag another audit field here"
        : "Drop a TMAudit field here";
      dropZone.append(empty);
    }

    addDropZoneEvents(dropZone);

    const removeCell = document.createElement("div");
    removeCell.className = "remove-cell";
    const remove = document.createElement("button");
    remove.className = "remove-map";
    remove.type = "button";
    remove.setAttribute("aria-label", `Remove mapping row for ${mapping.sourceLabel}`);
    remove.addEventListener("click", () => {
      clearMapping(mapping);
      renderAll();
      showToast(`${mapping.sourceLabel} mapping row cleared.`);
    });
    removeCell.append(remove);

    row.append(source, dropZone, createConfidenceCell(mapping), removeCell);
    elements.mappingRows.append(row);
  });
}

function clearMapping(mapping) {
  mapping.targetId = null;
  mapping.method = null;
  mapping.confidence = null;
  mapping.rationale = [];
  mapping.reference = null;
  mapping.suggested = null;
  mapping.manualOpen = false;
}

function createSuggestionCard(mapping) {
  const target = getTargetById(mapping.suggested.targetId);
  const card = document.createElement("div");
  const text = document.createElement("div");
  const button = document.createElement("button");

  card.className = "suggestion-card";
  card.addEventListener("click", (event) => {
    event.stopPropagation();
    selectedFieldRef = { type: "target", id: target.id };
    renderFieldProfile();
  });
  text.innerHTML = `
    <strong>${target.label}</strong>
    <span>Suggested match - ${mapping.suggested.confidence}%</span>
  `;
  button.type = "button";
  button.textContent = "Apply";
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    applySuggestion(mapping.id);
  });

  card.append(text, button);
  return card;
}

function createMappedPill(field, fromId) {
  const pill = document.createElement("div");
  pill.className = "mapped-pill";
  pill.draggable = true;
  pill.innerHTML = `<span>${field.label}</span>`;
  pill.title = "Drag to move this mapping to another row";

  pill.addEventListener("dragstart", (event) => {
    pill.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        type: "mapped",
        id: field.id,
        label: field.label,
        fromId,
      }),
    );
  });

  pill.addEventListener("dragend", () => {
    pill.classList.remove("dragging");
  });

  pill.addEventListener("click", (event) => {
    event.stopPropagation();
    selectedFieldRef = { type: "target", id: field.id };
    renderFieldProfile();
  });

  return pill;
}

function createConfidenceCell(mapping) {
  const cell = document.createElement("div");
  cell.className = "confidence-cell";

  if (mapping.targetId && mapping.method === "AI") {
    cell.append(createConfidenceBar(mapping.confidence, "AI match"));
    return cell;
  }

  if (mapping.targetId) {
    const manual = document.createElement("span");
    manual.className = "state-pill mapped";
    manual.textContent = mapping.method || "Manual";
    cell.append(manual);
    return cell;
  }

  if (mapping.suggested) {
    cell.append(createConfidenceBar(mapping.suggested.confidence, "Review"));
    return cell;
  }

  const waiting = document.createElement("span");
  waiting.className = "state-pill waiting";
  waiting.textContent = "Not mapped";
  cell.append(waiting);
  return cell;
}

function createConfidenceBar(value, label) {
  const wrapper = document.createElement("div");
  const caption = document.createElement("span");
  const meter = document.createElement("span");
  const fill = document.createElement("i");

  wrapper.className = "confidence-meter";
  caption.textContent = `${label} ${value}%`;
  meter.className = "meter-track";
  fill.style.width = `${Math.min(value, 100)}%`;
  meter.append(fill);
  wrapper.append(caption, meter);
  return wrapper;
}

function addDropZoneEvents(dropZone) {
  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("active");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("active");
  });

  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropZone.classList.remove("active");
    const payload = readPayload(event);

    if (!payload || payload.type === "source" || payload.type === "row") {
      showToast("Use a TeamMate Audit field as the mapping target.");
      return;
    }

    const targetMapping = mappings.find((item) => item.id === dropZone.dataset.id);
    if (!targetMapping) {
      return;
    }

    if (payload.type === "mapped" && payload.fromId !== targetMapping.id) {
      const sourceMapping = mappings.find((item) => item.id === payload.fromId);
      if (sourceMapping) {
        sourceMapping.targetId = null;
        sourceMapping.method = null;
        sourceMapping.confidence = null;
        sourceMapping.rationale = [];
        sourceMapping.reference = null;
        sourceMapping.manualOpen = false;
      }
    }

    setManualMapping(targetMapping, payload.id);
    renderAll();
    showToast(`${targetMapping.sourceLabel} mapped to ${payload.label}.`);
  });
}

function setManualMapping(mapping, targetId) {
  mapping.targetId = targetId;
  mapping.method = "Manual";
  mapping.confidence = null;
  mapping.rationale = ["Manual review selected this target field."];
  mapping.reference = null;
  mapping.suggested = null;
  mapping.manualOpen = true;
}

function applySuggestion(mappingId) {
  const mapping = mappings.find((item) => item.id === mappingId);
  if (!mapping || !mapping.suggested) {
    return;
  }

  mapping.targetId = mapping.suggested.targetId;
  mapping.method = "AI accepted";
  mapping.confidence = mapping.suggested.confidence;
  mapping.rationale = mapping.suggested.rationale;
  mapping.reference = mapping.suggested.reference;
  mapping.suggested = null;
  mapping.manualOpen = true;
  renderAll();
  showToast(`${mapping.sourceLabel} suggestion applied.`);
}

function addRowReorderEvents(row) {
  row.addEventListener("dragover", (event) => {
    if (!draggedRowId || draggedRowId === row.dataset.id) {
      return;
    }
    event.preventDefault();
    row.classList.add("row-drag-over");
  });

  row.addEventListener("dragleave", () => {
    row.classList.remove("row-drag-over");
  });

  row.addEventListener("drop", (event) => {
    if (!draggedRowId || draggedRowId === row.dataset.id) {
      return;
    }
    event.preventDefault();
    row.classList.remove("row-drag-over");
    moveMapping(draggedRowId, row.dataset.id);
    renderAll();
  });
}

function moveMapping(fromId, toId) {
  const fromIndex = mappings.findIndex((item) => item.id === fromId);
  const toIndex = mappings.findIndex((item) => item.id === toId);
  if (fromIndex < 0 || toIndex < 0) {
    return;
  }

  const [moved] = mappings.splice(fromIndex, 1);
  mappings.splice(toIndex, 0, moved);
  showToast(`${moved.sourceLabel} moved to position ${toIndex + 1}.`);
}

function readPayload(event) {
  try {
    return JSON.parse(event.dataTransfer.getData("application/json"));
  } catch {
    return null;
  }
}

function runExpertAISync() {
  elements.aiSync.disabled = true;
  elements.aiSync.classList.add("is-busy");
  aiRun = {
    ...aiRun,
    status: "running",
    decisions: [],
  };
  renderAiReview();
  showToast("Expert AI Sync is reviewing active fields.");

  window.setTimeout(() => {
    const usedTargets = new Set();
    const decisions = [];

    mappings = mappings.map((mapping) => {
      if (mapping.targetId && mapping.method === "Manual") {
        usedTargets.add(mapping.targetId);
        decisions.push({
          sourceLabel: mapping.sourceLabel,
          targetLabel: getTargetById(mapping.targetId).label,
          confidence: null,
          outcome: "manual",
          reason: "Existing manual mapping preserved.",
        });
        return mapping;
      }

      const decision = getBestDecision(mapping, usedTargets);
      const next = {
        ...mapping,
        targetId: null,
        method: null,
        confidence: null,
        rationale: [],
        reference: null,
        suggested: null,
        manualOpen: false,
      };

      if (decision && decision.score >= AUTO_THRESHOLD) {
        next.targetId = decision.target.id;
        next.method = "AI";
        next.confidence = decision.score;
        next.rationale = decision.rationale;
        next.reference = decision.reference;
        next.manualOpen = true;
        usedTargets.add(decision.target.id);
        decisions.push({ ...decision, outcome: "mapped" });
        return next;
      }

      if (decision && decision.score >= REVIEW_THRESHOLD) {
        next.suggested = {
          targetId: decision.target.id,
          confidence: decision.score,
          rationale: decision.rationale,
          reference: decision.reference,
        };
        next.manualOpen = true;
        decisions.push({ ...decision, outcome: "review" });
        return next;
      }

      decisions.push({
        sourceLabel: mapping.sourceLabel,
        targetLabel: null,
        confidence: null,
        outcome: "unmatched",
        rationale: ["No confident contextual or historical match found."],
        reference: null,
      });
      return next;
    });

    const autoMapped = mappings.filter((item) => item.targetId).length;
    const confidences = mappings
      .filter((item) => item.targetId && item.confidence)
      .map((item) => item.confidence);
    const averageConfidence = confidences.length
      ? Math.round(
          confidences.reduce((total, value) => total + value, 0) /
            confidences.length,
        )
      : null;

    aiRun = {
      status: "complete",
      autoMapped,
      manualNeeded: mappings.length - autoMapped,
      averageConfidence,
      decisions,
    };

    elements.aiSync.disabled = false;
    elements.aiSync.classList.remove("is-busy");
    renderAll();
    showToast(
      `${autoMapped} fields mapped. ${mappings.length - autoMapped} need review.`,
    );
  }, 850);
}

function getBestDecision(mapping, usedTargets) {
  const source = getSourceById(mapping.sourceId);
  const candidates = tmauditFields
    .filter((target) => target.active)
    .filter((target) => !usedTargets.has(target.id))
    .map((target) => scoreCandidate(source, target))
    .sort((a, b) => b.score - a.score);

  return candidates[0] || null;
}

function scoreCandidate(source, target) {
  const sourceLabelTokens = expandTokens(tokenize(source.label));
  const targetLabelTokens = expandTokens(tokenize(target.label));
  const sourceContextTokens = expandTokens(
    tokenize(
      `${source.label} ${source.type} ${source.group} ${source.description} ${source.keywords.join(" ")}`,
    ),
  );
  const targetContextTokens = expandTokens(
    tokenize(
      `${target.label} ${target.type} ${target.group} ${target.description} ${target.keywords.join(" ")}`,
    ),
  );
  const reference = referenceMemory[source.id] || null;
  let score = 0;
  const rationale = [];

  if (normalize(source.label) === normalize(target.label)) {
    score += 24;
    rationale.push("Exact field-name alignment.");
  }

  const labelOverlap = overlapRatio(sourceLabelTokens, targetLabelTokens);
  if (labelOverlap > 0) {
    const labelScore = Math.round(labelOverlap * 22);
    score += labelScore;
    rationale.push("Source and target labels share related terms.");
  }

  const contextOverlap = overlapRatio(sourceContextTokens, targetContextTokens);
  if (contextOverlap > 0) {
    const contextScore = Math.round(contextOverlap * 24);
    score += contextScore;
    rationale.push("Descriptions, types, and taxonomy context are similar.");
  }

  if (source.type === target.type) {
    score += 9;
    rationale.push("Field data types match.");
  }

  if (source.group === target.group) {
    score += 7;
    rationale.push("Field groups match.");
  }

  if (reference && reference.targetId === target.id) {
    score += reference.confidence;
    rationale.push("Past mapping reference supports this target.");
  }

  return {
    sourceLabel: source.label,
    target,
    targetLabel: target.label,
    score: Math.min(Math.round(score), 98),
    rationale,
    reference,
  };
}

function normalize(value) {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_/?&]/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokenize(value) {
  return normalize(value).split(" ").filter(Boolean);
}

function expandTokens(tokens) {
  const expanded = new Set(tokens);
  tokens.forEach((token) => {
    (synonymMap[token] || []).forEach((synonym) => expanded.add(synonym));
  });
  return expanded;
}

function overlapRatio(sourceSet, targetSet) {
  if (!sourceSet.size || !targetSet.size) {
    return 0;
  }

  let overlap = 0;
  sourceSet.forEach((token) => {
    if (targetSet.has(token)) {
      overlap += 1;
    }
  });

  return overlap / Math.max(sourceSet.size, targetSet.size);
}

function renderSummary() {
  const configured = mappings.filter((item) => item.targetId);
  elements.configuredList.innerHTML = "";
  elements.mappedCount.textContent = configured.length;
  elements.mappingTotal.textContent = mappings.length;
  elements.summaryCount.textContent = configured.length;

  if (!configured.length) {
    const empty = document.createElement("div");
    empty.className = "empty-summary";
    empty.textContent = "No fields configured yet.";
    elements.configuredList.append(empty);
    return;
  }

  configured.forEach((mapping) => {
    const target = getTargetById(mapping.targetId);
    const item = document.createElement("div");
    item.className = "configured-item";
    item.innerHTML = `
      <strong>${mapping.sourceLabel} -> ${target.label}</strong>
      <span>${mapping.method}${mapping.confidence ? ` - ${mapping.confidence}%` : ""}</span>
    `;
    elements.configuredList.append(item);
  });
}

function renderAiReview() {
  elements.aiRunState.textContent =
    aiRun.status === "running"
      ? "Analyzing active fields"
      : aiRun.status === "complete"
        ? "Last sync complete"
        : "Ready";
  elements.autoMappedCount.textContent = aiRun.autoMapped;
  elements.manualNeededCount.textContent = aiRun.manualNeeded;
  elements.averageConfidence.textContent = aiRun.averageConfidence
    ? `${aiRun.averageConfidence}%`
    : "--";
  elements.aiInsights.innerHTML = "";

  const steps = document.querySelectorAll(".agent-steps span");
  steps.forEach((step, index) => {
    step.classList.toggle(
      "active",
      aiRun.status === "running" ? index < 2 : aiRun.status === "complete",
    );
  });

  if (aiRun.status === "ready") {
    const empty = document.createElement("div");
    empty.className = "empty-summary";
    empty.textContent = "Prior mapping memory is ready.";
    elements.aiInsights.append(empty);
    return;
  }

  if (aiRun.status === "running") {
    const loading = document.createElement("div");
    loading.className = "ai-loading";
    loading.innerHTML = `
      <span></span>
      <div>
        <strong>Comparing field context</strong>
        <p>Checking labels, data types, descriptions, and prior references.</p>
      </div>
    `;
    elements.aiInsights.append(loading);
    return;
  }

  const priority = [...aiRun.decisions]
    .sort((a, b) => outcomeRank(a.outcome) - outcomeRank(b.outcome))
    .slice(0, 8);

  priority.forEach((decision) => {
    const item = document.createElement("div");
    item.className = `ai-insight ${decision.outcome}`;
    const targetText = decision.targetLabel || "Manual review";
    const scoreText = decision.score ? `${decision.score}%` : "Manual";
    const reason =
      decision.reference?.evidence ||
      decision.rationale?.[0] ||
      decision.reason ||
      "Reviewed by Expert AI.";

    item.innerHTML = `
      <div>
        <strong>${decision.sourceLabel} -> ${targetText}</strong>
        <span>${scoreText} - ${formatOutcome(decision.outcome)}</span>
      </div>
      <p>${reason}</p>
    `;
    elements.aiInsights.append(item);
  });
}

function outcomeRank(outcome) {
  if (outcome === "review" || outcome === "unmatched") {
    return 0;
  }
  if (outcome === "mapped") {
    return 1;
  }
  return 2;
}

function formatOutcome(outcome) {
  if (outcome === "mapped") {
    return "Auto mapped";
  }
  if (outcome === "review") {
    return "Needs review";
  }
  if (outcome === "manual") {
    return "Manual preserved";
  }
  return "No confident match";
}

function renderContextLedger() {
  const activeSource = tmrcFields.filter((field) => field.active).length;
  const activeTarget = tmauditFields.filter((field) => field.active).length;
  const referenceHits = mappings.filter((mapping) => referenceMemory[mapping.sourceId]).length;
  const reviewQueue = mappings.filter((mapping) => !mapping.targetId).length;

  elements.contextFieldCount.textContent = activeSource + activeTarget;
  elements.contextReferenceCount.textContent = referenceHits;
  elements.contextRuleCount.textContent = validationRules.length;
  elements.contextReviewCount.textContent = reviewQueue;
}

function renderFieldProfile() {
  const field = getFieldByRef(selectedFieldRef) || tmrcFields[0];
  const profileType = selectedFieldRef?.type === "target" ? "TMAudit" : "TMRC";
  const profile = getFieldProfile(field, selectedFieldRef?.type || "source");
  const bestReference = selectedFieldRef?.type === "source" ? referenceMemory[field.id] : null;
  const linkedMapping = mappings.find(
    (mapping) =>
      mapping.sourceId === field.id ||
      (selectedFieldRef?.type === "target" && mapping.targetId === field.id),
  );

  elements.profileBadge.textContent = profileType;
  elements.selectedFieldProfile.innerHTML = `
    <div class="profile-card">
      <h4>${field.label}</h4>
      <p>${field.description}</p>
      <div class="sample-list">
        ${profile.samples.map((sample) => `<span>${sample}</span>`).join("")}
      </div>
    </div>
    <div class="profile-grid">
      <div><strong>Type</strong><span>${field.type}</span></div>
      <div><strong>Group</strong><span>${field.group}</span></div>
      <div><strong>Owner</strong><span>${profile.owner}</span></div>
      <div><strong>Sensitivity</strong><span>${profile.sensitivity}</span></div>
      <div><strong>Usage</strong><span>${profile.usage}</span></div>
      <div><strong>Validation</strong><span>${profile.validation}</span></div>
    </div>
    <div class="profile-card">
      <h4>Agent Evidence</h4>
      <p>${
        bestReference?.evidence ||
        linkedMapping?.reference?.evidence ||
        "No prior reference yet. The agent will rely on label, type, group, and description similarity."
      }</p>
    </div>
  `;
}

function renderAll() {
  elements.sourceCount.textContent = tmrcFields.filter((field) => field.active).length;
  elements.targetCount.textContent = tmauditFields.filter((field) => field.active).length;
  renderFieldLibrary(
    elements.sourceFields,
    tmrcFields,
    "source",
    elements.sourceSearch.value,
  );
  renderFieldLibrary(
    elements.targetFields,
    tmauditFields,
    "target",
    elements.targetSearch.value,
  );
  renderMappingRows();
  renderSummary();
  renderAiReview();
  renderContextLedger();
  renderFieldProfile();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2300);
}

elements.sourceSearch.addEventListener("input", renderAll);
elements.targetSearch.addEventListener("input", renderAll);
elements.aiSync.addEventListener("click", runExpertAISync);
elements.dropNewRow.addEventListener("dragover", (event) => {
  event.preventDefault();
  elements.dropNewRow.classList.add("active");
});
elements.dropNewRow.addEventListener("dragleave", () => {
  elements.dropNewRow.classList.remove("active");
});
elements.dropNewRow.addEventListener("drop", (event) => {
  event.preventDefault();
  elements.dropNewRow.classList.remove("active");
  const payload = readPayload(event);

  if (!payload || payload.type !== "source") {
    showToast("Drop a TeamMate R&C field here to create a mapping row.");
    return;
  }

  const mapping = mappings.find((item) => item.sourceId === payload.id);
  if (!mapping) {
    return;
  }

  mapping.manualOpen = true;
  renderAll();
  showToast(`${mapping.sourceLabel} added for manual mapping.`);
});

elements.clearMappings.addEventListener("click", () => {
  mappings = mappings.map((item) => ({
    ...item,
    targetId: null,
    method: null,
    confidence: null,
    rationale: [],
    reference: null,
    suggested: null,
    manualOpen: false,
  }));
  aiRun = createEmptyRun();
  renderAll();
  showToast("All mapping targets cleared.");
});

elements.resetDemo.addEventListener("click", () => {
  mappings = buildInitialMappings();
  aiRun = createEmptyRun();
  renderAll();
  showToast("Demo mappings restored.");
});

elements.saveMappings.addEventListener("click", () => {
  const configured = mappings.filter((item) => item.targetId).length;
  showToast(`${configured} mapping${configured === 1 ? "" : "s"} saved.`);
});

renderAll();
