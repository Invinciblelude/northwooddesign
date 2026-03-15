/**
 * Northwood AI Assistant – Demo
 * Answers questions about products, pricing, process, contact.
 * Can be upgraded to Trion or real AI API.
 */
(function() {
  const responses = {
    product: "We offer standard and custom office furniture, plus architectural millwork. Desks, conference tables, seating, reception desks, and wall units. Partners can browse the full catalog and request quotes in the Partner Login area.",
    products: "We offer standard and custom office furniture, plus architectural millwork. Desks, conference tables, seating, reception desks, and wall units. Partners can browse the full catalog and request quotes in the Partner Login area.",
    pricing: "Pricing varies by product and project. Approved partners can log in to view catalog pricing and request custom quotes. We also provide concept drawings at no charge.",
    price: "Pricing varies by product and project. Approved partners can log in to view catalog pricing and request custom quotes. We also provide concept drawings at no charge.",
    quote: "Request a quote by logging in as a partner, or contact us directly at (510) 731-6505 or info@northwooddp.com. We respond to all inquiries promptly.",
    contact: "Northwood Design Partners • 1550 Atlantic Street, Union City, CA 94587 • (510) 731-6505 • info@northwooddp.com",
    address: "1550 Atlantic Street, Union City, CA 94587",
    phone: "(510) 731-6505",
    email: "info@northwooddp.com",
    process: "We develop concept drawings at no charge, provide ongoing consultations, and work with your timeline. Design features and quotation requests are always specific. We accommodate to your project time requirements.",
    partner: "Approved partners can log in to browse our product catalog and request pricing. Use the Partner Login button in the header.",
    catalog: "The product catalog is available to approved partners. Log in to see desks, chairs, conference tables, and architectural millwork with pricing.",
    hello: "Hi! I'm the Northwood AI assistant. Ask me about our products, pricing, how to get a quote, or our contact info.",
    hi: "Hi! Ask me about products, pricing, or how to contact us.",
    help: "I can help with: products & catalog, pricing & quotes, contact info, or our process. What would you like to know?"
  };

  function getResponse(text) {
    const t = text.toLowerCase().trim();
    for (const [key, reply] of Object.entries(responses)) {
      if (t.includes(key)) return reply;
    }
    return "I can help with products, pricing, quotes, or contact info. Try asking 'What products do you offer?' or 'How do I get a quote?'";
  }

  function init() {
    const toggle = document.getElementById('ai-chat-toggle');
    const panel = document.getElementById('ai-chat-panel');
    const close = document.getElementById('ai-chat-close');
    const input = document.getElementById('ai-chat-input');
    const send = document.getElementById('ai-chat-send');
    const messages = document.getElementById('ai-chat-messages');

    if (!toggle || !panel) return;

    toggle.onclick = () => {
      panel.classList.toggle('open');
      if (panel.classList.contains('open') && messages.children.length === 0) {
        addMsg('bot', "Hi! I'm the Northwood AI assistant. Ask about products, pricing, or how to get a quote.");
      }
    };
    close.onclick = () => panel.classList.remove('open');

    function addMsg(who, text) {
      const div = document.createElement('div');
      div.className = 'chat-msg ' + who;
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function sendMsg() {
      const text = input.value.trim();
      if (!text) return;
      addMsg('user', text);
      input.value = '';
      setTimeout(() => addMsg('bot', getResponse(text)), 400);
    }

    send.onclick = sendMsg;
    input.onkeydown = (e) => { if (e.key === 'Enter') sendMsg(); };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
