import React from 'react';

export default function GetInTouch() {
  return (
    <>
      <section
        className="bg-warning text-white p-5 position-relative mx-0 mx-md-5"
        style={{ top: '130px', zIndex: 1000 }}
      >
        <div className="container-fluid px-3 px-md-5">
          <div className="row align-items-center text-center text-md-start">
            {/* Heading */}
            <div className="col-12 col-md-8 order-1 order-md-1 mb-3 mb-md-0">
              <h1 className="h3 h-md-1">Smartest Way to Generate Electricity</h1>
            </div>

            {/* Button */}
            <div className="col-12 col-md-4 order-2 order-md-2 text-center text-md-end">
              <button
                onClick={() => alert('Get In Touch clicked!')}
                className="btn btn-dark px-4 py-2 rounded"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>

        <style>
          {`
            .btn-dark:hover {
              background-color: yellow !important;
              color: black !important;
            }
          `}
        </style>
      </section>
    </>
  );
}
