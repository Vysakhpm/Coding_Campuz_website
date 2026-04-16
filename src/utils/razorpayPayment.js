let razorpayScriptPromise;

const loadRazorpayScript = () => {
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Razorpay requires a browser environment"));
      return;
    }

    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
};

export const openRazorpayPayment = async (amount, courseName) => {
  await loadRazorpayScript();

  if (!window.Razorpay) {
    throw new Error("Razorpay SDK not available");
  }

  const key =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_RAZORPAY_KEY) ||
    (typeof process !== "undefined" && process.env?.RAZORPAY_KEY) ||
    "";

  if (!key) {
    throw new Error("Razorpay key is missing. Please configure the public key.");
  }

  const amountInPaise = Math.round(Number(amount) * 100);

  return new Promise((resolve, reject) => {
    const options = {
      key,
      amount: amountInPaise,
      currency: "INR",
      name: "Coding Campuz",
      description: "Course Enrollment",
      prefill: {
        name: "Student",
        email: "student@codingcampuz.online",
        contact: "9999999999",
      },
      notes: {
        course: courseName,
      },
      theme: {
        color: "#4f46e5",
      },
      handler: (response) => {
        // TODO: Send response.razorpay_payment_id to backend for verification.
        resolve(response);
      },
      modal: {
        ondismiss: () => reject(new Error("Payment dismissed")),
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  });
};
