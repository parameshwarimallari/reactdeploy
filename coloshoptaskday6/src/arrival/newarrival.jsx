import "./arrival.css"
import product1 from "../assets/product_3.png"
import product2 from "../assets/product_4.png"
import product3 from "../assets/product_5.png"
import product4 from "../assets/product_6.png"
import product5 from "../assets/product_7.png"
import product6 from "../assets/product_8.png"
import product7 from "../assets/product_9.png"
import product10 from "../assets/product_10.png"
function Arrivals() {

    let arrivals = [


        {
            imageURL: product1,
            title: "Fujifilm X100T 16 MP Digital Camera (Silver)",
            price: "$520.00"
        },
        {
            imageURL:product2,
            title: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
            price: "$610.00"
        },
        {
            imageURL: product3,
            title: "Blue Yeti USB Microphone Blackout Edition",
            price: "$120.00"
        },
        {
            imageURL: product4,
            title: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
            price: "$410.00"
        },
        {
            imageURL: product5,
            title: "Pryma Headphones, Rose Gold & Grey",
            price: "$280.00"
        },
        {
            imageURL: product6,
            title: "Fujifilm X100T 16 MP Digital Camera (Silver)",
            price: "$520.00"
        },
        {
            imageURL: product7,
            title: "Fujifilm X100T 16 MP Digital Camera (Silver)",
            price: "$520.00",
        },
        {
            imageURL: product10,
            title: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
            price: "$610.00",
        },
        {
            imageURL: product3,
            title: "Blue Yeti USB Microphone Blackout Edition",
            price: "$120.00",
        },
        {
            imageURL: product7,
            title: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
            price: "$410.00",
        },
        {
            imageURL: product2,
            title: "Pryma Headphones, Rose Gold & Grey",
            price: "$280.00",
        },
        {
            imageURL: product7,
            title: "Fujifilm X100T 16 MP Digital Camera (Silver)",
            price: "$520.00",
        },
        {
            imageURL: product3,
            title: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
            price: "$610.00",
        },
        {
            imageURL: product7,
            title: "Blue Yeti USB Microphone Blackout Edition",
            price: "$120.00",
        },
        {
            imageURL: product2,
            title: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
            price: "$410.00",
        },
        {
            imageURL: product3,
            title: "Pryma Headphones, Rose Gold & Grey",
            price: "$280.00",
        }
    ]
    return (
        <div>
            <div className="top">
                <h1>NEW ARRIVALS</h1>
                <button id="b1">ALL</button>
                <button id="b2">Womens</button>
                <button id="b3">Accessiors</button>
                <button id="b4">Mens</button>
            </div>

          <div style={{
            width:"100%",
            display:"flex",
            flexWrap: "wrap",
            gap:"1rem",
             boxShadow: "0 4px 8px rgba(181, 45, 45, 0.1)"
            
            }}>



              {arrivals.map((value, index) => (<div key={index} style={{
width:"280px",
backgroundColor:" #f6f4f2ff",
borderRadius:"4%",
padding:"1rem"



              }}>
                <img src={value.imageURL} alt="" />
                <p style={{
 fontSize: "large"

                }}>{value.title}</p>
                <h4 style={{textAlign:"center",color:"red"}}
                
                >{value.price}</h4>



            </div>))
            }

          </div>



        </div>








    )
}

export default Arrivals;