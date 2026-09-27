"use server";
import ReplyMessageEmail from "@/emails/Reply";
import { transporter } from "@/libs/emailSender";
import { createElement } from "react";
import { render } from "react-email";
import { actionHandlerFor } from "@/utils/actionHandler";
import { readingRequestApi } from "@/api/reading-request";

export const sendReply = async ({
  recipientName,
  originalMessage,
  replyMessage,
  senderName,
  senderEmail,
}: {
  recipientName: string;
  originalMessage: string;
  replyMessage: string;
  senderName: string;
  senderEmail: string;
}) => {
  const element = createElement(ReplyMessageEmail, {
    recipientName,
    originalMessage,
    replyMessage,
    senderName,
  });
  const emailHtml = await render(element);

  const options = {
    from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_USER}>`,
    to: senderEmail,
    subject:
      "Prayers are heard and your reading has arrived. Please open and read carefully",
    html: emailHtml,
  };

  await transporter.sendMail(options);
};

export const changeReadingRequestStatus = actionHandlerFor(
  readingRequestApi.changeStatus,
);
