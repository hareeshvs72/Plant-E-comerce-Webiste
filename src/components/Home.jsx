import React from 'react'
import "./home.css"


function Home() {
  return (
    <>
    <div id='section2-container'>
        <div className="row px-5 py-4">
            <div className="col-md-3  d-flex align-items-center justify-content-md-start flex-column flex-md-row  paymnetservice">
                <i className="fa-solid fa-truck fa-2xl me-3 mt-md-0 mt-4"></i>
                <div>
                    <h3 className=' fs-5 mt-md-0 mt-4'>Free Delivery</h3>
                    <p className='d-none d-md-flex '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius sunt quod sequi facere! Fugit dolorum tempora </p>
                </div>
            </div>
            <div className="col-md-1 d-flex align-items-center justify-content-md-center flex-column flex-md-row paymnetservice ">
                <div className='whiteBar'></div>
            </div>
            <div className="col-md-3  d-flex align-items-center justify-content-md-start flex-column flex-md-row paymnetservice">
                <i className="fa-solid fa-credit-card fa-2xl me-3 mt-md-0 mt-4"></i>
                <div>
                    <h3 className=' mt-md-0 fs-5 mt-4'>Safe Payment</h3>
                    <p className='d-none d-md-flex '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius sunt quod sequi facere! Fugit dolorum tempora </p>
                </div>
            </div>
            <div className="col-md-1 d-flex align-items-center justify-content-center flex-column flex-md-row paymnetservice"  >
                <div className='whiteBar'></div>
            </div>
            <div className="col-md-3  d-flex align-items-center justify-content-md-start flex-column flex-md-row paymnetservice " >
                <i className="fa-solid fa-hand-holding-heart fa-2xl me-3 mt-md-0 mt-4"></i>
                <div>
                    <h3 className=' mt-md-0 fs-5 mt-4'>Friendly Service</h3>
                    <p className='d-none d-md-flex '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius sunt quod sequi facere! Fugit dolorum tempora </p>
                </div>
            </div>
        </div>
    </div>
     <section className='container'>
        <div className="row my-3  ">
            <div className="col-md-1"></div>
             <div className="col-md-4" id='bigsale'>
                <div className='ms-4 '>
                    <h6>Big Sale Product</h6>
                    <h4>Indoor Plants</h4>

                    <a href="#" role="button">Shop Now</a>
                </div>
               
                 <img width={"100%"}  height={"100%"}src="https://static.vecteezy.com/system/resources/thumbnails/054/126/781/small_2x/plant-in-a-pot-on-a-isolate-on-transparent-background-png.png"  alt="plant" />
                 
            </div>
            <div className="col-md-1"></div>
            <div className="col-md-4  mt-2 mt-md-0" id='bigsale'>
                <div className='me-3'>
                    <h6>Top Products</h6>
                    <h4>Herbal Plants</h4>

                    <a href="#">Shop Now</a>
                </div>
                <img src="https://png.pngtree.com/png-vector/20240813/ourmid/pngtree-areca-palm-plant-isolated-tree-with-pot-png-image_13463883.png"  alt="plant" />
            </div>
            <div className="col-md-1"></div>
        </div>
     </section>
    </>
  )
}

export default Home