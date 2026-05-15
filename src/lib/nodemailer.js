
import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "dharshini.codes@gmail.com",
    pass: "toev gklj fdsy yini",
  },
});

