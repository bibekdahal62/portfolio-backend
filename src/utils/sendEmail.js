import { Resend } from "resend";
import config from "../config/config.js";

const resend = new Resend(config.resendKey);

const sendEmail = async ({
  from = `Portfolio <${config.emailDomain}>`,
  to,
  subject,
  html,
}) => {
  const { data } = await resend.emails.send({
    from,
    to,
    subject,
    html,
  });
  return data;
};

export default sendEmail;
