/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';
import parse from 'html-react-parser';

const Footer = ({ selectedComics }) => {
  const [emailInfos, setEmailInfos] = useState({
    // Valores vêm do .env (fora do Git); veja .env.example.
    email: process.env.REACT_APP_EMAILJS_RECEIVER,
    name: 'Projeto LOL',
    templateId: process.env.REACT_APP_EMAILJS_TEMPLATEID,
    serviceId: process.env.REACT_APP_EMAILJS_SERVICEID,
    userId: process.env.REACT_APP_EMAILJS_USERID,
    message: null,
    statusSent: false,
  });

  const buildMessage = (comics) => {
    let m = '';
    if (comics) {
      comics.map((c) => {
        m += `<h3>${c.title}</h3><img src='${c.thumbnail.path}.${
          c.thumbnail.extension
        }' alt='${c.title}' /><p>${c.description && parse(c.description)}</p>`;

        return m;
      });
    }
    return m;
  };

  const sendFeedback = (serviceId, templateId, variables, userId) => {
    window.emailjs
      .send(serviceId, templateId, variables, userId)
      .then((res) => {
        setEmailInfos({ ...emailInfos, statusSent: true });
      })
      // Handle errors here however you like, or use a React error boundary
      .catch((err) =>
        console.error(
          'Oh well, you failed. Here some thoughts on the error that occured:',
          err
        )
      );
  };

  const handleSubmit = () => {
    const message = selectedComics;
    sendFeedback(
      emailInfos.serviceId,
      emailInfos.templateId,
      {
        message_html: buildMessage(selectedComics),
        from_name: emailInfos.name,
        reply_to: emailInfos.email,
      },
      emailInfos.userId
    );
  };

  return (
    <footer className="flex w-full justify-center border-t border-line p-[30px]">
      {selectedComics.length > 0 ? (
        <form className="flex flex-col items-center" id="contact-form">
          <input
            onClick={() => handleSubmit()}
            type="button"
            className="cursor-pointer bg-brand-dark p-[15px] font-bold uppercase text-white transition-colors duration-200 ease-in hover:bg-black"
            value="Enviar Selecionados por e-mail"
          />
          <span
            className={`mt-2.5 text-[#60df54] ${
              emailInfos.statusSent ? 'block' : 'hidden'
            }`}
          >
            E-mail enviado com sucesso!
          </span>
        </form>
      ) : (
        ''
      )}
    </footer>
  );
};

export default Footer;
