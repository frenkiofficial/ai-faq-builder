// Built by @frenkiofficial — https://github.com/frenkiofficial
// All demo content lives in this single object. app.js only reads FAQ_DATA.
const FAQ_DATA = {
  categories: ["Ordering & Shipping", "Payments", "Returns", "Services", "General"],

  templates: [
    {
      id: "online-store",
      label: "Online Store",
      icon: "🛍",
      description: "A shop that sells physical products and ships them to customers.",
      businessPlaceholder: "e.g. Northwind Goods",
      productPlaceholder: "e.g. handmade candles",
      faqs: [
        { category: "Ordering & Shipping", question: "How long will my order take to arrive?", answer: "Orders placed before 2pm ship the same business day. Standard delivery takes 3–5 business days, and express delivery takes 1–2 business days. You will get a tracking link by email as soon as your parcel leaves our warehouse." },
        { category: "Ordering & Shipping", question: "Do you ship internationally?", answer: "Yes, we ship to more than 40 countries. International delivery usually takes 7–14 business days, and any customs fees or import taxes are the responsibility of the recipient. Shipping costs are calculated at checkout based on your location." },
        { category: "Ordering & Shipping", question: "How can I track my order?", answer: "Once your order ships, we email you a tracking number and a link to the courier's tracking page. You can also check the status any time from the order confirmation email, or contact us with your order number and we will look it up for you." },
        { category: "Ordering & Shipping", question: "Can I change or cancel my order after placing it?", answer: "Yes, as long as your order has not shipped yet. Contact us within 12 hours of placing the order and we can change the delivery address, swap an item, or cancel it for a full refund. Once an order has shipped, it can no longer be changed." },
        { category: "Payments", question: "Which payment methods do you accept?", answer: "We accept Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay. All payments are processed over an encrypted connection, and we never store your full card details on our servers." },
        { category: "Payments", question: "Is it safe to pay by card on your website?", answer: "Yes. Checkout uses 256-bit SSL encryption and is handled by a PCI-DSS compliant payment provider. We never see or store your card number — the payment provider processes it securely on their side." },
        { category: "Payments", question: "When will I be charged for my order?", answer: "Your card is charged when you place the order. If an item is out of stock and we have to cancel part of your order, we refund the amount for that item within 3–5 business days." },
        { category: "Returns", question: "What is your return policy?", answer: "You can return any unused item in its original packaging within 30 days of delivery for a full refund or an exchange. Start a return from your order confirmation email, print the prepaid label, and drop the parcel at any post office." },
        { category: "Returns", question: "How long does a refund take?", answer: "Once your return arrives at our warehouse, we inspect it and issue the refund within 2 business days. The money then takes 3–5 business days to appear on your statement, depending on your bank." },
        { category: "Returns", question: "What if my item arrives damaged or faulty?", answer: "We are sorry about that — please send us a photo of the damage within 7 days of delivery and we will send a replacement straight away, or refund you in full. You do not need to return the damaged item." },
        { category: "General", question: "Do you offer gift wrapping?", answer: "Yes, gift wrapping is free. Just tick the gift-wrap box at checkout and add a short message — we will wrap the item in our signature paper and include your note, with no prices inside the parcel." },
        { category: "General", question: "How do I contact customer support?", answer: "You can reach us by email at support@{businessDomain}, or through the contact form on this site. We reply within one business day, Monday to Friday, 9am to 6pm." }
      ]
    },
    {
      id: "beauty-salon",
      label: "Beauty Salon",
      icon: "💅",
      description: "A salon offering hair, nails, skin and beauty treatments by appointment.",
      businessPlaceholder: "e.g. Glow Studio",
      productPlaceholder: "e.g. hair colouring",
      faqs: [
        { category: "Services", question: "Do I need to book an appointment in advance?", answer: "We recommend booking at least 2–3 days ahead, especially for weekends, as our most popular time slots fill up quickly. Walk-ins are welcome when a stylist is free, but we cannot guarantee a slot without a booking." },
        { category: "Services", question: "What services do you offer?", answer: "We offer haircuts and styling, colouring and highlights, manicures and pedicures, facials, waxing, and bridal packages. A full price list is available on our services page, and every treatment starts with a free consultation." },
        { category: "Services", question: "How long does a hair colour appointment take?", answer: "A full colour takes around 2–3 hours, including consultation, application, processing and styling. A root touch-up usually takes 60–90 minutes. Your stylist will give you an accurate time estimate when you book." },
        { category: "Services", question: "Do you offer services for weddings and special events?", answer: "Yes, we have bridal and event packages that include a trial session, hair and makeup on the day, and styling for the bridal party. We recommend booking at least 4 weeks in advance, and a 30% deposit secures your date." },
        { category: "Payments", question: "How do I pay, and do you take deposits?", answer: "We accept cards, cash, and mobile payments. Appointments over $80 require a 30% deposit at booking, which is deducted from your final bill. The deposit is fully refundable if you cancel at least 48 hours ahead." },
        { category: "Payments", question: "Do you sell gift cards?", answer: "Yes, gift cards are available in any amount from $25 and are valid for 12 months. You can buy one in the salon or have a digital gift card emailed to the recipient — just let us know the amount and the message." },
        { category: "Returns", question: "What is your cancellation policy?", answer: "You can cancel or reschedule free of charge up to 24 hours before your appointment. Cancellations with less than 24 hours' notice, or missed appointments, are charged 50% of the booked service." },
        { category: "Returns", question: "What if I am not happy with my treatment?", answer: "Please tell us within 7 days and we will invite you back for a free fix with a senior stylist. Your satisfaction matters to us — if we cannot put it right, we will discuss a partial refund with you." },
        { category: "General", question: "Do I need a patch test before colouring?", answer: "Yes, if you are a new colour client or have not had colour with us in the last 6 months, we need a patch test at least 48 hours before your appointment. It takes 5 minutes and it is free — it keeps you safe from allergic reactions." },
        { category: "General", question: "Can I bring my children to my appointment?", answer: "Children are welcome to wait with you, but for safety reasons they cannot sit in the styling area during chemical treatments. We have a small waiting corner with books and colouring sheets." },
        { category: "General", question: "Where can I park?", answer: "There is free 2-hour street parking right outside the salon, and a public car park 200 metres away on the same street. We are also a 5-minute walk from the nearest bus stop." }
      ]
    },
    {
      id: "saas",
      label: "SaaS Product",
      icon: "💻",
      description: "A subscription software product with plans, accounts and support.",
      businessPlaceholder: "e.g. Taskflow",
      productPlaceholder: "e.g. project management software",
      faqs: [
        { category: "General", question: "What is {business}?", answer: "{business} is {product} that helps small teams plan work, track progress, and collaborate in one place. You can create projects, assign tasks, set deadlines, and see everything your team is working on at a glance." },
        { category: "General", question: "Is there a free trial?", answer: "Yes, every plan starts with a 14-day free trial — no credit card required. You get full access to all paid features during the trial, and you can cancel any time before it ends without being charged." },
        { category: "General", question: "Do I need to install anything?", answer: "No. {business} runs entirely in your browser, and we also have apps for iOS and Android. Your data is stored securely in the cloud and syncs automatically across all your devices." },
        { category: "Payments", question: "How does pricing work?", answer: "We charge per user, per month. The Starter plan is $12 per user per month, Pro is $24, and Business is $39. Annual billing saves you 20% on every plan. You can change or cancel your plan at any time from your billing settings." },
        { category: "Payments", question: "What payment methods do you accept?", answer: "We accept Visa, Mastercard, American Express, and PayPal. Annual plans can also be paid by bank transfer or invoice — just contact our sales team and we will set it up for you." },
        { category: "Payments", question: "Can I cancel my subscription any time?", answer: "Yes, you can cancel in two clicks from your account settings. You keep access until the end of your current billing period, and we never charge a cancellation fee. Your data stays available for 90 days after cancellation in case you come back." },
        { category: "Services", question: "Can I invite my whole team?", answer: "Yes, invite as many teammates as your plan allows — there is no limit on the Pro and Business plans. Each person gets their own login, and you control who can see or edit each project with role-based permissions." },
        { category: "Services", question: "Does {business} integrate with other tools?", answer: "Yes, we integrate with Slack, Google Workspace, Microsoft 365, Zapier, and more than 40 other tools. You can also use our public API and webhooks to connect {business} to your own systems." },
        { category: "Services", question: "How do I get help if something goes wrong?", answer: "Our support team replies within a few hours on business days via live chat and email. Pro and Business plans also get priority support and a dedicated success manager. Our help centre and video guides cover most common questions." },
        { category: "General", question: "Is my data safe with {business}?", answer: "Yes. All data is encrypted in transit and at rest, we back up your data daily, and we are GDPR compliant. You can export or delete your data at any time, and we never sell your information to third parties." },
        { category: "General", question: "Can I import data from another tool?", answer: "Yes, you can import projects, tasks and contacts from CSV files, or directly from Trello, Asana, Monday and Notion using our one-click importers. Most teams finish their import in under an hour." }
      ]
    },
    {
      id: "restaurant",
      label: "Restaurant / Café",
      icon: "🍽",
      description: "A restaurant or café with dine-in, takeaway and table bookings.",
      businessPlaceholder: "e.g. The Corner Table",
      productPlaceholder: "e.g. brunch and coffee",
      faqs: [
        { category: "Services", question: "Do I need a reservation?", answer: "Reservations are recommended for dinner and weekends, when we fill up fast. You can book online in under a minute or call us. Walk-ins are always welcome at lunch — if we are full, the wait is usually no more than 15–20 minutes." },
        { category: "Services", question: "Do you offer takeaway or delivery?", answer: "Yes, we offer takeaway and delivery within a 5 km radius. Order online or by phone, and delivery takes 30–45 minutes on average. You can also order ahead and pick up at the counter — we will have it ready at your chosen time." },
        { category: "Services", question: "Do you cater for events or large groups?", answer: "Yes, we cater for birthdays, office lunches and celebrations of 10 to 60 guests. We offer set menus, buffet options and a private dining area. Get in touch at least one week ahead so we can plan the menu with you." },
        { category: "Services", question: "Do you have vegetarian, vegan or gluten-free options?", answer: "Yes, about a third of our menu is vegetarian, and we have vegan and gluten-free dishes clearly marked. Please tell your server about any allergy — our kitchen can adapt most dishes, and we take cross-contamination seriously." },
        { category: "Payments", question: "What payment methods do you accept?", answer: "We accept all major cards, mobile payments, and cash. We can split the bill across cards at the table, and a 10% service charge is added to tables of 6 or more." },
        { category: "Payments", question: "Do you sell gift vouchers?", answer: "Yes, gift vouchers are available in any amount from $20, in the restaurant or online. They are valid for 12 months and can be used for food, drinks, and takeaway." },
        { category: "Ordering & Shipping", question: "What are your opening hours?", answer: "We are open Monday to Friday, 8am to 10pm, Saturday 9am to 11pm, and Sunday 9am to 4pm. The kitchen closes 30 minutes before we do, and last orders for drinks are 15 minutes before closing." },
        { category: "Ordering & Shipping", question: "Is there parking nearby?", answer: "Yes, there is free street parking after 6pm and a public car park a 2-minute walk away. We are also on two bus routes, and there is a bike rack right outside the front door." },
        { category: "General", question: "Are children welcome?", answer: "Absolutely. We have high chairs, a kids' menu, and colouring sheets to keep little ones busy. Children under 5 eat free from the kids' menu when dining with an adult." },
        { category: "General", question: "Do you allow dogs?", answer: "Well-behaved dogs are welcome on our outdoor terrace, and we keep a water bowl and a few dog treats behind the counter. Only assistance dogs are allowed inside the dining room." },
        { category: "General", question: "Can I work from your café with my laptop?", answer: "Yes, we have free Wi-Fi and plenty of power outlets. Laptops are welcome before 5pm on weekdays — we just ask that you order a drink or snack every hour or so during busy times." }
      ]
    }
  ],

  generic: [
    { category: "General", question: "How can I contact {business}?", answer: "You can reach us by email, phone, or through the contact form on our website. We aim to reply to every message within one business day." },
    { category: "General", question: "Where is {business} located?", answer: "{business} is based in your local area and serves customers nearby and online. Check our contact page for the full address, opening hours, and directions." },
    { category: "General", question: "What makes {business} different?", answer: "We focus on doing one thing well: giving every customer personal, honest service. No pushy sales, no hidden fees — just good work, clear prices, and support when you need it." }
  ],

  // Rule-based Q&As built for a custom business type typed by the user.
  customTypeFaqs: [
    { category: "General", question: "What does {business} do?", answer: "{business} provides {product} for customers who want a reliable, friendly service. Everything we do is designed around making it easy to get started and easy to get help when you need it." },
    { category: "General", question: "How do I get started with {business}?", answer: "Getting started takes just a few minutes. Tell us what you need — in person, by phone, or through our website — and we will walk you through the next steps and give you a clear price before anything begins." },
    { category: "Services", question: "What is included in {product}?", answer: "Every {product} package from {business} includes a free consultation, a clear written quote, and ongoing support while we work together. There are no hidden extras — if something costs more, we tell you first." },
    { category: "Services", question: "How long does {product} usually take?", answer: "It depends on the size of the job, but most {product} work is finished within a few days. We will give you a realistic timeline before we start, and keep you updated if anything changes." },
    { category: "Payments", question: "How much does {product} cost?", answer: "Prices depend on what you need, and every quote is free. Contact us with a few details and we will send you a clear price — usually within one business day — with no obligation." },
    { category: "Payments", question: "How can I pay?", answer: "We accept bank transfer, all major cards, and cash. For larger jobs we can agree a payment schedule, such as a deposit to start and the balance on completion." },
    { category: "Returns", question: "What if I am not happy with the result?", answer: "Tell us within 14 days and we will do our best to put it right — free of charge where the work is ours to fix. We would rather fix a problem than lose a customer." },
    { category: "Ordering & Shipping", question: "How do I book or order?", answer: "You can book or order through our website, by phone, or by messaging us directly. We confirm every booking in writing so you always know exactly what is arranged and when." }
  ],

  embedIntro: "Frequently asked questions",
  previewTitle: "Help Center"
};
