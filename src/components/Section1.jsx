import React from 'react'

function Section1() {
    return (
        <>
            <header id='container' className=''>

                <nav className="navbar navbar-expand-lg  p-3  ">
                    <div className="container-fluid px-5">
                        <a className="navbar-brand" href="#">
                            <div >
                                <img src='https://png.pngtree.com/png-vector/20220617/ourmid/pngtree-flower-pot-and-plant-logo-png-image_5188105.png' width={"80px"} height={"80px"} alt="logo" />
                                Plants Avenue
                            </div>
                        </a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse " id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto d-flex align-items-center justify-content-center mb-2 mb-lg-0 ">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="#">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="#">Shop</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="#">About</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link active" aria-disabled="true">Blog</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link active" aria-disabled="true">Contact</a>
                                </li>
                            </ul>

                        </div>
                        <div>
                            <ul className='d-inline-flex list-unstyled'>
                                <li><i className="fa-solid fa-heart me-2 "></i></li>
                                <li><i className="fa-solid fa-cart-shopping  me-2"></i></li>
                                <li><i className="fa-solid fa-user  me-2"></i></li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <section id='section2'>
                    <div className='row  p-5 '>
                        <div className='col-md-6 text-justify p-5 '>
                            <h1 id='headding'>Bring The Nature Close To You</h1>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id officiis consectetur deserunt eveniet atque fuga molestiae laboriosam voluptatum aut corporis? Consequatur, molestiae asperiores? Tempora numquam id dolorem commodi ea quod.</p>
                            <button className="btn btn-primary d-flex align-items-center gap-2">
                                Discover Now
                                <span className="bg-white text-primary rounded-circle p-2 d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </span>
                            </button>
                        </div>
                        <div className="col-md-6" id='imagesconatinersection'>
                            <div id='headrerimage'>
                                <img src="https://png.pngtree.com/png-vector/20231130/ourmid/pngtree-a-beauty-plant-in-white-pot-on-background-png-image_10785997.png" alt="" />
                                <div id='priceofheader'>
                                    <p><span>Price</span><span>$8</span></p>


                                </div>
                            </div>

                        </div>
                    </div>


                </section>
            </header>
        </>
    )
}

export default Section1