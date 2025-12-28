import { useState, useCallback} from "react";
import FleetCard from "../components/FleetCard";

const Admin = () => {
    const [fleets, setFleets] = useState([]);
    const [form, setForm] = useState({
        regNo : "",
        category : "Car",
        driver : "",
        available : "Available",
    });

    const handleAddFleet = () => {
        if (!form.regNo || !form.driver) {
            alert("All fields are required");
            return;
        }

        setFleets((prev)=> [...prev, {...form, id: Date.now() }]);
        setForm({
            regNo : "",
            category : "Car",
            driver : "",
            available : "Available",
        });
    };

    const updateDriver = useCallback((id)=>{
        const name = window.prompt("Enter new driver name");
        if(!name || !name.trim()) return;

        setFleets((prev)=> 
         prev.map((f)=>
        f.id === id ? {...f, driver : name} : f)
        );
    }, []);

    const toggleAvailability = useCallback((id) => {
        setFleets((prev)=>
        prev.map((f)=>
        f.id === id ? {
            ...f,
            available : f.available === "Available"
            ? "Unavailable" 
            : "Available"
        } 
        : f
    ));
    }, []);

    const deleteFleet = useCallback((id)=> {
        if(window.confirm("Do you want to delete the Vehicle?")) {
            setFleets((prev) => prev.filter((f)=> f.id !== id));
        }
    }, []);

    return (
        <div style={{ display : "flex"}}>
           {/* Sidebar */}
           <div style={{ width: "30%", padding: 20}}>
            <h3>Add Fleet</h3>
            <input 
            placeholder="Vehicle Reg No"
            value={form.regNo}
            onChange={(e)=> setForm({...form, regNo: e.target.value})
        }
        />
        <br /><br />
        <select 
        value={form.category}
        onChange={(e)=> setForm({...form, category: e.target.value})
    }
    >
        <option>Auto</option>
        <option>Car</option>
        <option>Truck</option>
        <option>Bus</option>
    </select>
    <br /><br />

    <input 
    placeholder="Driver Name"
    value={form.driver}
    onChange={(e)=> setForm({...form, driver: e.target.value})
}
/>
<br /><br />
   
   <select 
   value={form.available}
   onChange={(e)=> setForm({...form, available: e.target.value})
}
>
    <option>Available</option>
    <option>Unavailable</option>
</select>
<br /><br />

<button onClick={handleAddFleet}>Add Fleet</button>
    </div>

    <div style={{width: "70%", padding: 20}}>
        <h2>Fleet List</h2>
        {fleets.map((fleet) => (
            <FleetCard 
            key={fleet.id}
            fleet={fleet}
            onUpdate={updateDriver}
            onToggle={toggleAvailability}
            onDelete={deleteFleet}
            />
        ))}

    </div>
        </div>
    );
};

export default Admin;