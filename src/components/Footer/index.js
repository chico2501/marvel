/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';
import parse from 'html-react-parser';
import './style.scss';

const Footer = ({ selectedComics }) => {
  const [emailInfos, setEmailInfos] = useState({
    // Valores vêm do .env (fora do Git); veja .env.example.
    email: process.env.REACT_APP_EMAILJS_RECEIVER,
    name: 'Marvel Prov',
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
    <footer>
      {selectedComics.length > 0 ? (
        <form className="form" id="contact-form">
          <input
            onClick={() => handleSubmit()}
            type="button"
            value="Enviar Selecionados por e-mail"
          />
          <span className={`status_email ${emailInfos.statusSent && 'ativo'}`}>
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
