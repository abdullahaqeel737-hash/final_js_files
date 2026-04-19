import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SubCategoriesProduct = (props) => {

  const [allproduct, setallproduct] = useState([])
  const [Subproduct, setSubproduct] = useState([])

  useEffect(() => {

    window.scrollTo(0, 0)

    fetch("https://demo.app/AllProduct", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(res7 => res7.json())
      .then(res8 => {
        setallproduct(res8)
        const NonActive = res8.filter((res9) => {
          if (res9.status && res9.Product_Catagories === "Cars") {
            return res9
          }
        })

        setSubproduct(NonActive)
      })

  }, [])

  return (
    <>
      <main className="main">
        <div className="text-center">
          <div className="container">
            <h1 className="page-title">Rent a Car in Sector G-3 Islamabad – Ideal for Daily & Extended Rentals</h1>
          </div>
        </div>

        <div className="page-content">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">

                <section>
                  <h2>Rent a Car in Sector G-3 Islamabad – Ideal for Daily & Extended Rentals</h2>

                  <p style={{ color: "black", fontWeight: "400" }}>
                    We provide reliable and professional car rental services in Islamabad tailored for your needs.
                  </p>

                  <p style={{ color: "black", fontWeight: "400" }}>
                    Whether you need a car for business, family trips, or tourism, we ensure comfort and convenience.
                  </p>

                  <ul style={{ color: "black", fontWeight: "400" }}>
                    <li>Affordable rental packages</li>
                    <li>Professional drivers available</li>
                    <li>Clean and maintained vehicles</li>
                    <li>Flexible booking options</li>
                  </ul>

                  <p style={{ color: "black", fontWeight: "400" }}>
                    Book now and enjoy a smooth and hassle-free travel experience.
                  </p>
                </section>

              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default SubCategoriesProduct;
