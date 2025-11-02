export const SignUpAPI = (data) => {
  const { email, password } = data;

  return new Promise((resolve, reject) => {
    console.log("⏳ Signing up...");

    setTimeout(() => {
      // Basic mock validation
      if (!email || !password) {
        reject({ message: "Email and password are required.", success: false });
      } else if (!email.includes("@")) {
        reject({ message: "Invalid email format.", success: false });
      } else if (password.length < 6) {
        reject({
          message: "Password must be at least 6 characters long.",
          success: false,
        });
      } else {
        // Mock user data to return
        resolve({
          message: "Signup successful 🎉",
          success: true,
        });
      }
    }, 2000); // Simulate 2s network delay
  });
};
