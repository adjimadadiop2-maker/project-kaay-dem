import React from 'react'

export default function Pagination({ meta, onPageChange }) {

  if (!meta || meta.last_page <= 1) return null

  return (

    <>
      <style>{`

        /* ==========================
            PAGINATION KAAY DEM
        =========================== */


        .pagination-container {

          margin-top:30px;

          display:flex;

          justify-content:center;

          align-items:center;

          gap:15px;

        }



        .pagination-container button {

          padding:10px 20px;

          border-radius:25px;

          border:1px solid rgba(7,17,31,.15);

          background:white;

          color:#07111f;

          font-size:14px;

          font-weight:600;

          cursor:pointer;

          transition:.3s ease;

          box-shadow:
          0 4px 12px rgba(0,0,0,.08);

        }



        .pagination-container button:hover:not(:disabled){

          background:#e5a93d;

          color:#07111f;

          transform:translateY(-2px);

          box-shadow:
          0 8px 20px rgba(229,169,61,.35);

        }



        .pagination-container button:disabled {

          cursor:not-allowed;

          opacity:.35;

          background:#ddd;

        }




        .pagination-info {


          background:
          linear-gradient(
            135deg,
            #07111f,
            #17324d
          );


          color:#f8f1df;


          padding:10px 22px;


          border-radius:25px;


          font-size:14px;


          font-weight:600;


          box-shadow:
          0 5px 15px rgba(0,0,0,.2);

        }




        /* Animation */

        .pagination-container button {

          animation:fadeIn .4s ease;

        }


        @keyframes fadeIn {

          from {

            opacity:0;

            transform:translateY(10px);

          }


          to {

            opacity:1;

            transform:translateY(0);

          }

        }




        /* Mobile */

        @media(max-width:600px){

          .pagination-container {

            flex-direction:column;

            gap:12px;

          }


        }


      `}</style>



      <div className="pagination-container">


        <button
          disabled={meta.current_page <= 1}
          onClick={() => onPageChange(meta.current_page - 1)}
          className="rounded-lg border border-route-night/20 px-3 py-1.5 text-sm disabled:opacity-30"
        >

          ← Précédent

        </button>



        <span className="pagination-info">

          Page {meta.current_page} / {meta.last_page}

        </span>



        <button
          disabled={meta.current_page >= meta.last_page}
          onClick={() => onPageChange(meta.current_page + 1)}
          className="rounded-lg border border-route-night/20 px-3 py-1.5 text-sm disabled:opacity-30"
        >

          Suivant →

        </button>


      </div>

    </>

  )
}