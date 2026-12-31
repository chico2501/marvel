import React from 'react';
import parse from 'html-react-parser';
// eslint-disable-next-line import/no-unresolved
import PropTypes from 'prop-types';

const Modal = ({ statusModal, closeModal }) => {
  const { infos, status } = statusModal;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 transition-opacity duration-[400ms] ease-in ${
        status ? 'opacity-100' : 'opacity-0'
      }`}
      id="modal"
    >
      <div className="relative flex h-[80vh] max-h-[600px] w-[90vw] max-w-[800px] flex-col bg-[#ddd] px-5 py-[15px] text-[#333] min-[1081px]:w-[50vw]">
        <button
          type="button"
          onClick={() => closeModal()}
          title="Fechar"
          className="absolute -right-[15px] -top-[15px] w-[30px] rounded-full bg-brand text-center font-bold leading-[30px] text-white hover:bg-brand-dark"
        >
          x
        </button>
        <h2 className="mb-5 text-2xl font-bold">{infos.title}</h2>
        <div className="flex flex-col items-center overflow-y-auto min-[761px]:flex-row min-[761px]:items-start">
          <img
            src={`${infos.thumbnail.path}.${infos.thumbnail.extension}`}
            alt={infos.title}
            className="mb-[15px] h-[300px] max-w-[250px] border border-[#666] min-[761px]:mb-0 min-[761px]:mr-[15px] min-[761px]:h-[460px] min-[761px]:max-w-[300px]"
          />
          <div>
            <p className="leading-[22px]">
              {infos.description && parse(infos.description)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

Modal.propTypes = {
  statusModal: PropTypes.shape.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default Modal;
