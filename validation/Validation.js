export function validateForm(data) {
  const nameRegex = /^[a-zA-Z\s]{2,50}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // const mobileRegex = /^[6-9]\d{9}$/;
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  const cityRegex = /^[a-zA-Z\s]{2,50}$/;
  const addressRegex = /^[a-zA-Z0-9\s,.-]{5,100}$/;
  const pincodeRegex = /^[1-9][0-9]{5}$/;

  if (!nameRegex.test(data.name)) return false;
  if (!emailRegex.test(data.email)) return false;
  // if (!mobileRegex.test(data.mobile)) return false;
  if (!isValidDOB(data.dob)) return false;
  if (!panRegex.test(data.pan)) return false;
  if (!cityRegex.test(data.city)) return false;
  if (!addressRegex.test(data.address)) return false;
  if (!pincodeRegex.test(data.pincode)) return false;
  if (!isValidAmount(data.donationAmount)) return false;
  if (data.customAmount && !isValidAmount(data.customAmount)) return false;

  return true;
}

export function isValidDOB(dob) {
  const birthDate = new Date(dob);
  if (isNaN(birthDate.getTime())) return false;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  return age >= 18;
}

export function isValidAmount(amount) {
  return !isNaN(amount) && Number(amount) > 0;
}
