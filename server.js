require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
// const {validateForm, isValidDOB, isValidAmount } = require("./validation/Validation");

const app = express();

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors()); // allow frontend to call backend

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,        // SSL port
  secure: true, 
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS, 
  },
});

// POST endpoint for sending form data
app.post("/send", async (req, res) => {
  const { formType } = req.body;
  let emailText = "";

  if (formType === "one-time-donation") {
    const {
      name,
      email,
      mobile,
      dob,
      pan,
      country,
      state,
      city,
      address,
      pincode,
      donationAmount,
      customAmount,
      agreement,
    } = req.body;
// (!validateForm(req.body)) && res.status(400).send("Invalid form data");  
// (!isValidDOB(dob))&& res.status(400).send("Invalid date of birth");  
// (!isValidAmount(donationAmount))&& res.status(400).send("Invalid donation amount");  
// if(customAmount){
//   (!isValidAmount(customAmount))&& res.status(400).send("Invalid custom amount");
// }
    emailText = `
New Donation Form Submission

--- Donor Details ---
Full Name      : ${name}
Email ID       : ${email}
Mobile No      : ${mobile}
Date of Birth  : ${dob}
PAN No         : ${pan}
Country        : ${country}
State          : ${state}
City           : ${city}
Address        : ${address}
Pincode        : ${pincode}

--- Donation Details ---
Donation Amount: ${donationAmount} ${
      customAmount ? "(Custom Amount: " + customAmount + ")" : ""
    }
Agreed Terms   : ${agreement ? "Yes" : "No"}

Notes:
- Contributions are eligible for up to 50% tax benefit under Section 80G.
- Crime Control is registered as a non-profit organization.
`;
  } else if (formType === "monthly-donation") {
    const {
      nameMonthly,
      emailMonthly,
      mobileMonthly,
      dobMonthly,
      panMonthly,
      countryMonthly,
      stateMonthly,
      cityMonthly,
      addressMonthly,
      pincodeMonthly,
      monthlyAmount,
      customMonthlyAmount,
      agreementMonthly,
    } = req.body;
// (!validateForm(req.body)) && res.status(400).send("Invalid form data");  
// (!isValidDOB(dobMonthly))&& res.status(400).send("Invalid date of birth");  
// (!isValidAmount(monthlyAmount))&& res.status(400).send("Invalid donation amount");  
// if(customMonthlyAmount){
//   (!isValidAmount(customMonthlyAmount))&& res.status(400).send("Invalid custom amount");
// }
    emailText = `
New Monthly Donation Form Submission

--- Donor Details ---
Full Name       : ${nameMonthly}
Email ID        : ${emailMonthly}
Mobile No       : ${mobileMonthly}
Date of Birth   : ${dobMonthly}
PAN No          : ${panMonthly}
Country         : ${countryMonthly}
State           : ${stateMonthly}
City            : ${cityMonthly}
Address         : ${addressMonthly}
Pincode         : ${pincodeMonthly}

--- Donation Details ---
Monthly Amount  : ${monthlyAmount} ${
      customMonthlyAmount ? "(Custom Amount: " + customMonthlyAmount + ")" : ""
    }
Agreed Terms    : ${agreementMonthly ? "Yes" : "No"}

Notes:
- Contributions are eligible for up to 50% tax benefit under Section 80G.
- Crime Control is registered as a non-profit organization.
- This is a recurring monthly donation.
`;
  } else if (formType === "contact-us") {
    const { fname, lname, email, phone, message } = req.body;

    emailText = `
New Contact Form Submission

Name   : ${fname} ${lname}
Email  : ${email}
Phone  : ${phone}
Message: ${message}
  `;
  } else if (formType === "volunteer") {
    const {
      fname,
      lname,
      email,
      phone,
      age,
      availability,
      interest_area,
      mode,
      message,
    } = req.body;

    emailText = `Volunteer Form Submission
Name        : ${fname} ${lname}
Email       : ${email}
Phone       : ${phone}
Age         : ${age}
Availability: ${availability}
Interest    : ${interest_area}
Mode        : ${mode}
Message     : ${message}`;
  } else if (formType === "internship") {
    const {
      fname,
      lname,
      email,
      phone,
      college,
      course,
      duration,
      area,
      message,
    } = req.body;

    emailText = `Internship Application Form Submission
Name        : ${fname} ${lname}
Email       : ${email}
Phone       : ${phone}
College     : ${college}
Course      : ${course}
Duration    : ${duration}
Area        : ${area}
Message     : ${message}`;
  } else if (formType === "carrers") {
    const {
      fname,
      lname,
      email,
      phone,
      position,
      experience,
      employment_type,
      message,
    } = req.body;

    emailText = `Careers Application Form Submission
Name             : ${fname} ${lname}
Email            : ${email}
Phone            : ${phone}
Position Applied : ${position}
Experience       : ${experience} years
Employment Type  : ${employment_type}
Message          : ${message}`;
  } else {
    return res.status(400).send("Unknown form type");
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.OWNER_EMAIL, // where emails go
      subject: `New ${formType} Submission`,
      text: emailText,
    });
    res.send("Mail sent successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error sending mail");
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
