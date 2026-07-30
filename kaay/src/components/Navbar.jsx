import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {

  const { user, logout, isDriver, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (

    <>
      <style>{`

        /* NAVBAR */

        header {
          position: sticky;
          top: 0;
          z-index: 1000;

          background: linear-gradient(
            135deg,
            #07111f,
            #17324d
          );

          box-shadow:
            0 8px 25px rgba(0,0,0,0.35);

          backdrop-filter: blur(12px);
        }


        header nav {

          max-width:1200px;
          margin:auto;

          padding:18px 30px;

          display:flex;
          align-items:center;
          justify-content:space-between;
        }



        /* LOGO */

        .font-display {

          font-size:28px !important;

          font-weight:800;

          letter-spacing:1px;

          color:#f8f1df;

          transition:.3s;

        }


        .font-display span {

          color:#e5a93d;

          font-size:35px;

        }


        .font-display:hover {

          transform:scale(1.05);

        }



        /* LIENS */

        header a {

          text-decoration:none;

          transition:.3s ease;

        }


        header .flex.items-center a {

          color:#f8f1df;

          font-weight:500;

          position:relative;

        }



        header .flex.items-center a:hover {

          color:#e5a93d;

        }



        header .flex.items-center a::after {

          content:"";

          position:absolute;

          bottom:-6px;

          left:0;

          height:2px;

          width:0;

          background:#e5a93d;

          transition:.3s;

        }



        header .flex.items-center a:hover::after {

          width:100%;

        }




        /* BOUTONS */

        .bg-route-ochre {

          background:
          linear-gradient(
            135deg,
            #e5a93d,
            #ffc857
          ) !important;


          border-radius:30px !important;

          padding:10px 22px !important;

          font-weight:700 !important;

          color:#07111f !important;

          box-shadow:
          0 5px 15px rgba(229,169,61,.35);

          transition:.3s;

        }



        .bg-route-ochre:hover {

          transform:translateY(-3px);

          box-shadow:
          0 10px 25px rgba(229,169,61,.55);

        }



        button {

          cursor:pointer;

          border:none;

        }



        /* RESPONSIVE */

        @media(max-width:850px){

          header nav {

            flex-direction:column;

            gap:20px;

          }


          header .flex.items-center {

            flex-wrap:wrap;

            justify-content:center;

            gap:15px;

          }

        }


      `}</style>



      <header className="sticky top-0 z-10 bg-route-night text-route-sand">

        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">


          <Link to="/" className="font-display text-xl font-bold">

            Kaay Dem <span className="text-route-ochre">!</span>

          </Link>



          <div className="flex items-center gap-6 text-sm">


            <Link to="/recherche" className="hover:text-route-ochre">

              Rechercher un trajet

            </Link>



            {user ? (

              <>

                {isDriver && (

                  <Link 
                    to="/tableau-de-bord/conducteur"
                    className="hover:text-route-ochre"
                  >

                    Mes trajets

                  </Link>

                )}



                <Link 
                  to="/tableau-de-bord/passager"
                  className="hover:text-route-ochre"
                >

                  Mes réservations

                </Link>



                {!isDriver && (

                  <Link 
                    to="/devenir-conducteur"
                    className="hover:text-route-ochre"
                  >

                    Devenir conducteur

                  </Link>

                )}



                {isAdmin && (

                  <Link 
                    to="/admin"
                    className="hover:text-route-ochre"
                  >

                    Administration

                  </Link>

                )}



                <Link 
                  to="/profil"
                  className="hover:text-route-ochre"
                >

                  {user.name}

                </Link>



                <button 
                  onClick={handleLogout}
                  className="rounded-lg bg-route-ochre px-3 py-1.5 font-semibold text-route-night"
                >

                  Déconnexion

                </button>


              </>


            ) : (

              <>

                <Link 
                  to="/connexion"
                  className="hover:text-route-ochre"
                >

                  Connexion

                </Link>



                <Link 
                  to="/inscription"
                  className="rounded-lg bg-route-ochre px-3 py-1.5 font-semibold text-route-night"
                >

                  S'inscrire

                </Link>


              </>

            )}


          </div>


        </nav>


      </header>

    </>

  )
}