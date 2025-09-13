import { useState, useEffect } from "react";
function EffectComp() {
    const [value, setValue] = useState(0);

    useEffect(() => {
        document.title = `${value}`;

    });

    useEffect(()=>{
        
    })

    return (
        <div>
            <button onClick={() => setValue(value + 1)}>Click</button><br />
        </div>

    )
}

export default EffectComp;