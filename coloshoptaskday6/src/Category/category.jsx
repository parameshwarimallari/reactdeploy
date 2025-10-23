import "./category.css";

function Category() {
    const cat=[
      {
        title:"WOMEN'S",
        imageurl:"banner_1.jpg"

      },
       {
        title:"ACCESSORIES",
        imageurl:"https://coloshop-template.vercel.app/images/banner_2.jpg"

      },
       {
        title:"MEN'S",
        imageurl:"https://coloshop-template.vercel.app/images/banner_3.jpg"

      }
    ];
  return (
  <div style={{display:"flex",position:"relative"}}>
{
cat.map((value,index)=>(
<div key={index}>
<img src={value.imageurl} alt=""  height="200px"/>
<p style={{position:"absolute",top:"70px",marginLeft:"70px",background:"white",padding:"0.7rem"}}>{value.title}</p>



</div>
))}

  </div>

  
);
}

export default Category;