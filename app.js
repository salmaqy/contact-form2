// 🔥 TEST: check if JS is running
console.log("JS loaded");

// 1. Supabase setup
const supabaseUrl = "https://lwxchekcielnuniblzae.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3eGNoZWtjaWVsbnVuaWJsemFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2ODgwODAsImV4cCI6MjA5MjI2NDA4MH0.YLaXxpoY4W55cFF1PXA_lSBEXO1pg0ZY8ENWbJ9oJ4E";

const { createClient } = supabase;
const supabaseClient = createClient(supabaseUrl, supabaseKey);

// 2. Get elements
const form = document.getElementById("contact-form");
const status = document.getElementById("status");

// 3. Handle form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const { data, error } = await supabaseClient
    .from("Contacts")
    .insert([{ name, email, message }]);

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) {
    status.innerText = "Error: " + error.message;
    status.style.color = "red";
  } else {
    status.innerText = "Message sent!";
    status.style.color = "green";
    form.reset();
  }
});
