import React from 'react'
import "./product.css"


function Products() {
  return (
    <>
      <div className='d-flex align-items-center justify-content-center flex-column  mt-3'>
        <h1>Our Products</h1>
        <div>
            <span  id='prodcutbar'></span>
        </div>
      </div>

<section className='container mt-3'>
    
          <div className="row ">
            <div className="col-6 col-md-4 autoshow " id='conatiner-item'>
            <figure id='platimages'>
                <img src="https://png.pngtree.com/png-vector/20241226/ourmid/pngtree-a-potted-palm-plant-displayed-on-white-background-highlighting-its-rich-png-image_14907867.png" alt="" />
               
               
            </figure>
             <figcaption className='ms-3' >
                    <h4>Homalerno HUbisca</h4>
                    <h6>$4.00</h6>
                  <span> <i className="fa-solid fa-heart"></i></span>
                </figcaption>
           
            </div>
            <div className=" col-6 col-md-4 autoshow " id='conatiner-item'>
            <figure id='platimages'>
                <img src="https://png.pngtree.com/png-clipart/20240701/original/pngtree-peace-lily-in-white-black-pot-png-image_15458204.png" alt="" />
               
               
            </figure>
             <figcaption className='ms-3' >
                    <h4>Homalerno HUbisca</h4>
                    <h6>$4.00</h6>
                  <span> <i className="fa-solid fa-heart"></i></span>
                </figcaption>
           
            </div>
            <div className=" col-6 col-md-4 autoshow " id='conatiner-item'>
            <figure id='platimages'>
                <img src="https://png.pngtree.com/png-vector/20250416/ourmid/pngtree-indoor-potted-plant-in-modern-vase-png-image_15982735.png" alt="" />
               
               
            </figure>
             <figcaption className='ms-3' >
                    <h4>Homalerno HUbisca</h4>
                    <h6>$4.00</h6>
                  <span> <i className="fa-solid fa-heart"></i></span>
                </figcaption>
           
            </div>
            <div className="col-6 col-md-4  autoshow" id='conatiner-item'>
        <figure id='platimages'>
            <img src="https://png.pngtree.com/png-vector/20240223/ourmid/pngtree-indoor-plants-in-white-pot-ai-generative-png-image_11869677.png" alt="" />
           
           
        </figure>
         <figcaption className='ms-3' >
                <h4>Homalerno HUbisca</h4>
                <h6>$4.00</h6>
              <span> <i className="fa-solid fa-heart"></i></span>
            </figcaption>
       
        </div>
        <div className="col-md-4  col-6 autoshow" id='conatiner-item'>
        <figure id='platimages'>
            <img src="https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-plant-in-a-pot-png-image_14611311.png" alt="" />
           
           
        </figure>
         <figcaption className='ms-3' >
                <h4>Homalerno HUbisca</h4>
                <h6>$4.00</h6>
              <span> <i className="fa-solid fa-heart"></i></span>
            </figcaption>
       
        </div>
        <div className="col-md-4 col-6 autoshow" id='conatiner-item'>
        <figure id='platimages'>
            <img src="https://png.pngtree.com/png-vector/20240204/ourmid/pngtree-tropical-plant-in-a-pot-png-image_11613028.png" alt="" />
           
           
        </figure>
         <figcaption className='ms-3' >
                <h4>Homalerno HUbisca</h4>
                <h6>$4.00</h6>
              <span> <i className="fa-solid fa-heart"></i></span>
            </figcaption>
       
        </div>
          </div>
</section>
    
    </>
  )
}

export default Products