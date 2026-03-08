import { useState } from "react";

const Sixthcomponent = () =>{

    const [weight,setWeight] = useState(50);
return(
    <div className="Sixthcomponent">
        <h1>Welcome to Sixth component</h1>
        <h2>Current weight is:{weight}kg</h2>
        <button onClick={() =>setWeight(55)}>Click to update the weight</button>
    </div>
    )
}
export default Sixthcomponent;