import React from 'react'

function Form() {
  return (
    <>

<section className='mt-5 bg-success container-fluid py-3 px-5'>
       
             <h1 className='text-center '>Stay In The Loop With Special Offers. <br/> Plant Parenting Tips & More </h1>
             <form className='d-flex align-items-center justify-content-center  my-5'>
                <input type="text " className='form-controls py-2 ' placeholder='Email' />
                <button id='emailbtn' className='btn ms-2 '><i class="fa-brands fa-telegram " ></i></button>
             </form>

             <div id='form-bar'></div>
      
           <div className="row text-light p-4 ">
               <div className="col-12 col-md-2  ">
               <div className='d-flex justify-content-center mt-md-5 flex-column '>
                  <p>
                      123 hellow street ca 8083 la 
                  </p>
                  <p className=' d-flex  justify-content-center flex-column'> <span>+91 957898458998</span> <span>plantherbor@gmail.com</span></p>
               </div>
               
                
               </div >
               <div className="col-12 w-100 text-light col-md-1">
                 
                 <div id='formbar' className=''></div>
               </div>
               <div className="col-12 col-md-5 text-center p-3 pe-5">
                <h3>Plants</h3>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi voluptas pariatur molestias, ratione aliquam eaque provident tempora dignissimos necessitatibus, dolorum, maxime voluptate facere earum nisi quibusdam nihil iste quasi. Aliquam.</p>
                <div id='formSocial'>
                  <a href="#"><i className="fa-brands fa-square-instagram text-white fa-2xl me-2"></i></a>
                  <a href="#"><i className="fa-brands fa-facebook text-white fa-2xl me-2"></i></a>
                  <a href="#"><i className="fa-brands fa-youtube text-white fa-2xl me-2"></i></a>
                </div>
               </div>
               <div className="col-md-1 ">
                 <div id='formbar'></div>
               </div>
               <div className="col-md-3 col-12" >
                 <h3 className='text-center text-md-start mt-3 md-mt-0'>Pages</h3>
                 <div  id='footerlinks' className='d-flex justify-content-center flex-md-column flex-row'>
                   <a href="#" className='me-2'>Home</a>
                   <a href="#" className='me-2'>Shope</a>
                   <a href="#" className='me-2'>About</a>
                   <a href="#" className='me-2'>Blog</a>
                   <a href="#" className='me-2'>Contact</a>
                 </div>
               </div>
           </div>
           <div id='form-bar'></div>

           <div className='mt-3 d-flex align-items-center justify-content-center pt-2'>
              <p className='text-light'>@Designed By Hareesh Vs</p>
           </div>
</section> 
   </>
  )
}

export default Form