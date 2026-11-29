// Built by @frenkiofficial — https://github.com/frenkiofficial
// NOTE: all shared content lives in FAQ_DATA (data.js). This file only
// declares fq-* names, so the two classic scripts never collide in global scope.

var fqState = {
  templateId: "online-store",
  business: "Northwind Goods",
  product: "handmade candles",
  faqs: [],
  custom: [],
  filter: "All",
  query: "",
  openId: null,
  editingId: null,
  nextCustomId: 1
};

function fqEl(id) {
  return document.getElementById(id);
}

function fqFill(str, business, product) {
  var b = business || "our business";
  var p = product || "our products and services";
  var domain = b.toLowerCase().replace(/[^a-z0-9]+/g, "") || "business";
  return String(str || "")
    .replace(/\{business\}/g, b)
    .replace(/\{product\}/g, p)
    .replace(/\{businessDomain\}/g, domain + ".com");
}

function fqTemplateById(id) {
  var found = null;
  FAQ_DATA.templates.forEach(function (t) {
    if (t.id === id) found = t;
  });
  return found;
}

// Pure: build the FAQ list for a template (or "custom" type) + extra custom entries.
function fqBuildFaqs(templateId, business, product, extra) {
  var source;
  var template = fqTemplateById(templateId);
  if (template) {
    source = template.faqs;
  } else if (templateId === "custom") {
    source = FAQ_DATA.customTypeFaqs.concat(FAQ_DATA.generic);
  } else {
    source = FAQ_DATA.generic;
  }
  var out = source.map(function (f, i) {
    return {
      id: "t-" + i,
      category: f.category,
      question: fqFill(f.question, business, product),
      answer: fqFill(f.answer, business, product),
      custom: false
    };
  });
  (extra || []).forEach(function (f) {
    out.push({
      id: f.id,
      category: f.category,
      question: f.question,
      answer: f.answer,
      custom: true
    });
  });
  return out;
}

// Pure: filter by category chip + live search query.
function fqSearchFaqs(faqs, query, category) {
  var q = String(query || "").trim().toLowerCase();
  return (faqs || []).filter(function (f) {
    if (category && category !== "All" && f.category !== category) return false;
    if (!q) return true;
    return f.question.toLowerCase().indexOf(q) !== -1 ||
      f.answer.toLowerCase().indexOf(q) !== -1;
  });
}

// Pure: average answer length in words.
function fqAvgAnswerWords(faqs) {
  if (!faqs || !faqs.length) return 0;
  var total = 0;
  faqs.forEach(function (f) {
    total += String(f.answer || "").split(/\s+/).filter(Boolean).length;
  });
  return Math.round(total / faqs.length);
}

// Pure: build the embeddable HTML snippet for a FAQ list.
function fqBuildEmbedCode(faqs, business) {
  var title = business || "Frequently Asked Questions";
  var lines = [];
  lines.push("<!-- FAQ section generated with AI FAQ Builder by @frenkiofficial -->");
  lines.push('<section class="faq-section" style="max-width:720px;margin:0 auto;font-family:system-ui,sans-serif;">');
  lines.push('  <h2 style="font-size:24px;margin-bottom:16px;">' + fqEscapeHtml(title) + " — Frequently Asked Questions</h2>");
  (faqs || []).forEach(function (f) {
    lines.push('  <details style="border:1px solid #e5e7eb;border-radius:10px;padding:14px 16px;margin-bottom:10px;">');
    lines.push("    <summary style=\"cursor:pointer;font-weight:600;\">" + fqEscapeHtml(f.question) + "</summary>");
    lines.push('    <p style="margin:10px 0 0;color:#4b5563;line-height:1.6;">' + fqEscapeHtml(f.answer) + "</p>");
    lines.push("  </details>");
  });
  lines.push("</section>");
  return lines.join("\n");
}

function fqEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fqHighlight(text, query) {
  var safe = fqEscapeHtml(text);
  var q = String(query || "").trim();
  if (!q) return safe;
  var idx = safe.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return safe;
  return safe.slice(0, idx) + "<mark>" + safe.slice(idx, idx + q.length) + "</mark>" +
    safe.slice(idx + q.length);
}

function fqCategoriesOf(faqs) {
  var seen = [];
  faqs.forEach(function (f) {
    if (seen.indexOf(f.category) === -1) seen.push(f.category);
  });
  return seen;
}

function fqRenderStats() {
  var visible = fqSearchFaqs(fqState.faqs, fqState.query, fqState.filter);
  fqEl("fqStatTotal").textContent = fqState.faqs.length;
  fqEl("fqStatCategories").textContent = fqCategoriesOf(fqState.faqs).length;
  fqEl("fqStatAvg").textContent = fqAvgAnswerWords(fqState.faqs) + " words";
  fqEl("fqVisibleCount").textContent = visible.length === fqState.faqs.length
    ? ""
    : "Showing " + visible.length + " of " + fqState.faqs.length + " questions";
}

function fqRenderChips() {
  var box = fqEl("fqCategoryChips");
  box.innerHTML = "";
  var cats = ["All"].concat(fqCategoriesOf(fqState.faqs));
  cats.forEach(function (c) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (fqState.filter === c ? " active" : "");
    btn.textContent = c;
    btn.addEventListener("click", function () {
      fqState.filter = c;
      fqRenderAll();
    });
    box.appendChild(btn);
  });
}

function fqFaqItem(faq, inPreview) {
  var item = document.createElement("div");
  item.className = "faq-item" + (fqState.openId === faq.id ? " open" : "");

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "faq-question";
  btn.setAttribute("aria-expanded", fqState.openId === faq.id ? "true" : "false");
  var qSpan = document.createElement("span");
  qSpan.innerHTML = fqHighlight(faq.question, fqState.query);
  var chevron = document.createElement("span");
  chevron.className = "faq-chevron";
  chevron.textContent = "›";
  btn.appendChild(qSpan);
  btn.appendChild(chevron);
  btn.addEventListener("click", function () {
    fqState.openId = fqState.openId === faq.id ? null : faq.id;
    fqRenderAll();
  });

  var answerWrap = document.createElement("div");
  answerWrap.className = "faq-answer-wrap";
  var answer = document.createElement("div");
  answer.className = "faq-answer";
  var answerText = document.createElement("p");
  answerText.innerHTML = fqHighlight(faq.answer, fqState.query);
  answer.appendChild(answerText);

  if (faq.custom && !inPreview) {
    var tools = document.createElement("div");
    tools.className = "faq-tools";
    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn small ghost";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () { fqStartEdit(faq.id); });
    var delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn small ghost danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function () { fqDeleteCustom(faq.id); });
    tools.appendChild(editBtn);
    tools.appendChild(delBtn);
    answer.appendChild(tools);
  }
  answerWrap.appendChild(answer);

  item.appendChild(btn);
  item.appendChild(answerWrap);
  return item;
}

function fqRenderList() {
  var box = fqEl("fqFaqList");
  box.innerHTML = "";
  var visible = fqSearchFaqs(fqState.faqs, fqState.query, fqState.filter);
  fqEl("fqEmpty").style.display = visible.length ? "none" : "block";
  var grouped = {};
  var order = [];
  visible.forEach(function (f) {
    if (!grouped[f.category]) { grouped[f.category] = []; order.push(f.category); }
    grouped[f.category].push(f);
  });
  order.forEach(function (cat) {
    var heading = document.createElement("h3");
    heading.className = "faq-group-heading";
    heading.textContent = cat;
    box.appendChild(heading);
    grouped[cat].forEach(function (f) {
      box.appendChild(fqFaqItem(f, false));
    });
  });
}

function fqRenderPreview() {
  fqEl("fqPreviewTitle").textContent = fqState.business + " — Help Center";
  fqEl("fqPreviewHeading").textContent = "How can we help?";
  var box = fqEl("fqPreviewList");
  box.innerHTML = "";
  var visible = fqSearchFaqs(fqState.faqs, fqState.query, "All");
  if (!visible.length) {
    var none = document.createElement("p");
    none.className = "hint";
    none.textContent = "No questions match your search.";
    box.appendChild(none);
    return;
  }
  var cats = fqCategoriesOf(visible);
  cats.forEach(function (cat) {
    var heading = document.createElement("h4");
    heading.className = "preview-group-heading";
    heading.textContent = cat;
    box.appendChild(heading);
    visible.filter(function (f) { return f.category === cat; }).forEach(function (f) {
      box.appendChild(fqFaqItem(f, true));
    });
  });
}

function fqRenderAll() {
  fqRenderStats();
  fqRenderChips();
  fqRenderList();
  fqRenderPreview();
}

function fqGenerate() {
  fqState.business = fqEl("fqBusinessName").value.trim() || "Our Business";
  fqState.product = fqEl("fqProduct").value.trim() || "";
  fqState.custom = [];
  fqState.nextCustomId = 1;
  fqState.filter = "All";
  fqState.query = "";
  fqEl("fqSearch").value = "";
  fqEl("fqPreviewSearch").value = "";
  fqState.openId = null;
  fqState.editingId = null;
  fqState.faqs = fqBuildFaqs(fqState.templateId, fqState.business, fqState.product, []);
  fqEl("fqAddNote").textContent = "FAQ set generated for " + fqState.business + " — " + fqState.faqs.length + " questions. Add your own below.";
  fqEl("fqEmbedOutput").value = "";
  fqRenderAll();
}

function fqRenderTemplates() {
  var box = fqEl("fqTemplateGrid");
  box.innerHTML = "";
  FAQ_DATA.templates.forEach(function (t) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "template-card" + (fqState.templateId === t.id ? " active" : "");
    var icon = document.createElement("span");
    icon.className = "template-icon";
    icon.textContent = t.icon;
    var label = document.createElement("span");
    label.className = "template-label";
    label.textContent = t.label;
    var desc = document.createElement("span");
    desc.className = "template-desc";
    desc.textContent = t.description;
    card.appendChild(icon);
    card.appendChild(label);
    card.appendChild(desc);
    card.addEventListener("click", function () {
      fqState.templateId = t.id;
      fqEl("fqBusinessName").placeholder = t.businessPlaceholder;
      fqEl("fqProduct").placeholder = t.productPlaceholder;
      fqRenderTemplates();
      fqGenerate();
    });
    box.appendChild(card);
  });

  var customCard = document.createElement("button");
  customCard.type = "button";
  customCard.className = "template-card" + (fqState.templateId === "custom" ? " active" : "");
  var cIcon = document.createElement("span");
  cIcon.className = "template-icon";
  cIcon.textContent = "✏️";
  var cLabel = document.createElement("span");
  cLabel.className = "template-label";
  cLabel.textContent = "Your own business";
  var cDesc = document.createElement("span");
  cDesc.className = "template-desc";
  cDesc.textContent = "Type any business type — we build a starter FAQ set from it.";
  customCard.appendChild(cIcon);
  customCard.appendChild(cLabel);
  customCard.appendChild(cDesc);
  customCard.addEventListener("click", function () {
    fqState.templateId = "custom";
    fqEl("fqBusinessName").placeholder = "e.g. Bloom Yoga Studio";
    fqEl("fqProduct").placeholder = "e.g. yoga classes";
    fqRenderTemplates();
    fqGenerate();
  });
  box.appendChild(customCard);
}

function fqStartEdit(id) {
  var found = null;
  fqState.custom.forEach(function (c) {
    if (c.id === id) found = c;
  });
  if (!found) return;
  fqState.editingId = id;
  fqEl("fqAddCategory").value = found.category;
  fqEl("fqAddQuestion").value = found.question;
  fqEl("fqAddAnswer").value = found.answer;
  fqEl("fqAddBtn").textContent = "Save changes";
  fqEl("fqAddNote").textContent = "Editing your question — press Save changes when done.";
  fqEl("fqAddQuestion").focus();
  window.scrollTo({ top: fqEl("fqAddForm").offsetTop - 20, behavior: "smooth" });
}

function fqDeleteCustom(id) {
  fqState.custom = fqState.custom.filter(function (c) { return c.id !== id; });
  fqState.faqs = fqState.faqs.filter(function (f) { return f.id !== id; });
  if (fqState.editingId === id) {
    fqState.editingId = null;
    fqEl("fqAddBtn").textContent = "Add question";
  }
  fqRenderAll();
}

function fqAddOrSaveCustom() {
  var category = fqEl("fqAddCategory").value;
  var question = fqEl("fqAddQuestion").value.trim();
  var answer = fqEl("fqAddAnswer").value.trim();
  if (!question || !answer) {
    fqEl("fqAddNote").textContent = "Please fill in both the question and the answer.";
    return;
  }
  if (fqState.editingId) {
    fqState.custom.forEach(function (c) {
      if (c.id === fqState.editingId) {
        c.category = category;
        c.question = question;
        c.answer = answer;
      }
    });
    fqState.faqs.forEach(function (f) {
      if (f.id === fqState.editingId) {
        f.category = category;
        f.question = question;
        f.answer = answer;
      }
    });
    fqEl("fqAddNote").textContent = "Question updated.";
    fqState.editingId = null;
    fqEl("fqAddBtn").textContent = "Add question";
  } else {
    var entry = {
      id: "c-" + (fqState.nextCustomId++),
      category: category,
      question: question,
      answer: answer,
      custom: true
    };
    fqState.custom.push(entry);
    fqState.faqs.push(entry);
    fqEl("fqAddNote").textContent = "Added — your question is now in the list below.";
  }
  fqEl("fqAddQuestion").value = "";
  fqEl("fqAddAnswer").value = "";
  fqState.filter = "All";
  fqState.openId = fqState.faqs[fqState.faqs.length - 1].id;
  fqRenderAll();
}

function fqCopyText(text, btn) {
  function done() {
    if (!btn) return;
    var old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = old; }, 1500);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { fqCopyFallback(text, done); });
  } else {
    fqCopyFallback(text, done);
  }
}

function fqCopyFallback(text, done) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  done();
}

function fqDownloadJson() {
  var payload = {
    business: fqState.business,
    product: fqState.product,
    generatedAt: new Date().toISOString(),
    faqs: fqState.faqs.map(function (f) {
      return { category: f.category, question: f.question, answer: f.answer };
    })
  };
  var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "faq-" + fqState.business.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

function fqLoadExample() {
  fqState.templateId = "saas";
  fqEl("fqBusinessName").value = "Taskflow";
  fqEl("fqProduct").value = "project management software";
  fqRenderTemplates();
  fqGenerate();
}

function fqInit() {
  var catSel = fqEl("fqAddCategory");
  FAQ_DATA.categories.forEach(function (c) {
    var opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    catSel.appendChild(opt);
  });

  fqRenderTemplates();
  fqEl("fqGenerate").addEventListener("click", fqGenerate);
  fqEl("fqExample").addEventListener("click", fqLoadExample);
  fqEl("fqReset").addEventListener("click", function () {
    fqState.templateId = "online-store";
    fqEl("fqBusinessName").value = "Northwind Goods";
    fqEl("fqProduct").value = "handmade candles";
    fqRenderTemplates();
    fqGenerate();
  });

  fqEl("fqSearch").addEventListener("input", function () {
    fqState.query = fqEl("fqSearch").value;
    fqEl("fqPreviewSearch").value = fqState.query;
    fqRenderAll();
  });
  fqEl("fqPreviewSearch").addEventListener("input", function () {
    fqState.query = fqEl("fqPreviewSearch").value;
    fqEl("fqSearch").value = fqState.query;
    fqRenderAll();
  });

  fqEl("fqAddBtn").addEventListener("click", fqAddOrSaveCustom);

  fqEl("fqCopyEmbed").addEventListener("click", function () {
    var code = fqBuildEmbedCode(fqSearchFaqs(fqState.faqs, "", "All"), fqState.business);
    fqEl("fqEmbedOutput").value = code;
    fqCopyText(code, fqEl("fqCopyEmbed"));
  });
  fqEl("fqDownloadJson").addEventListener("click", fqDownloadJson);

  fqGenerate();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fqInit);
  } else {
    fqInit();
  }
}

// Exposed for tests / console use (no global name collisions).
globalThis.FaqBuilder = {
  buildFaqs: fqBuildFaqs,
  searchFaqs: fqSearchFaqs,
  avgAnswerWords: fqAvgAnswerWords,
  buildEmbedCode: fqBuildEmbedCode,
  fill: fqFill,
  templates: FAQ_DATA.templates
};
