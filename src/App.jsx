import "./index.css";

function App() {

  return (
    <>


      <nav className="navbar">
        <div className="container">

          <h2>audiophile</h2>

          <ul className="nav-links">
            <li><a href="#">HOME</a></li>
            <li><a href="#">HEADPHONES</a></li>
            <li><a href="#">SPEAKERS</a></li>
            <li><a href="#">EARPHONES</a></li>
          </ul>

          <div>🛒</div>

        </div>
      </nav>


   
      <section className="hero">
        <h1>HEADPHONES</h1>
      </section>




      <section className="products">

        <div className="container">


          <div className="product">

            <img 
              src="https://via.placeholder.com/400"
              alt=""
            />

            <div className="product-content">

              <span>NEW PRODUCT</span>

              <h2>
                XX99 MARK II
                HEADPHONES
              </h2>

              <p>
                The new XX99 Mark II headphones are the pinnacle
                of pristine audio.
              </p>

              <button>
                SEE PRODUCT
              </button>

            </div>

          </div>




          <div className="product reverse">

            <img 
              src="https://via.placeholder.com/400"
              alt=""
            />

            <div className="product-content">


              <h2>
                XX99 MARK I
                HEADPHONES
              </h2>

              <p>
                As the gold standard for headphones,
                the XX99 Mark I offers detailed sound.
              </p>


              <button>
                SEE PRODUCT
              </button>


            </div>

          </div>






          <div className="product">


            <img 
              src="https://via.placeholder.com/400"
              alt=""
            />


            <div className="product-content">


              <h2>
                XX59
                HEADPHONES
              </h2>


              <p>
                Enjoy your audio almost anywhere
                and customize it to your liking.
              </p>


              <button>
                SEE PRODUCT
              </button>


            </div>


          </div>



        </div>


      </section>






      <section className="about">

        <div className="container">


          <div className="about-wrapper">


            <div className="about-content">


              <h2>
                BRINGING YOU THE
                <span> BEST </span>
                AUDIO GEAR
              </h2>


              <p>
                Located at the heart of New York City,
                Audiophile is the premier store for high end
                headphones, speakers and audio accessories.
              </p>


            </div>



            <img 
              src="https://via.placeholder.com/450"
              alt=""
            />


          </div>


        </div>


      </section>



    </>
  )
}


export default App;