import { useState } from "react"; 
 
const Form = () => { 
    const [formData, setFormData] = useState({ 
        name: "", 
        email: "", 
        password: "" 
    }); 
 
    const [errors, setErrors] = useState({}); 
    const [success, setSuccess] = useState(""); 
 
    const handleChange = (e) => { 
        setFormData({ 
            ...formData, 
            [e.target.name]: e.target.value 
        }); 
    }; 
 
    const validate = () => { 
        let newErrors = {}; 
 
        if (!formData.name) newErrors.name = "Name is required"; 
        if (!formData.email) newErrors.email = "Email is required"; 
        if (!formData.password) newErrors.password = "Password is required"; 

        const emailRegex = /\S+@\S+\.\S+/; 
        if (formData.email && !emailRegex.test(formData.email)) { 
            newErrors.email = "Invalid email format"; 
        } 

        if (formData.password && formData.password.length < 6) { 
            newErrors.password = "Password must be at least 6 characters"; 
        } 
 
        return newErrors; 
    }; 
 
    const handleSubmit = (e) => { 
        e.preventDefault(); 
 
        const validationErrors = validate(); 
        setErrors(validationErrors); 
 
        if (Object.keys(validationErrors).length === 0) { 
            setSuccess("Form submitted successfully!"); 
            setFormData({ name: "", email: "", password: "" }); 
 
            setTimeout(() => setSuccess(""), 3000); 
        } else { 
            setSuccess(""); 
        } 
    }; 
 
    return ( 
        <div className="container"> 
            <h2>BSIT Student Form</h2> 
 
            <form onSubmit={handleSubmit}> 
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Enter name" 
                    value={formData.name} 
                    onChange={handleChange} 
                /> 
                <p className="error">{errors.name}</p> 
 
                <input 
                    type="text" 
                    name="email" 
                    placeholder="Enter email" 
                    value={formData.email} 
                    onChange={handleChange} 
                /> 
                <p className="error">{errors.email}</p> 
 
                <input 
                    type="password" 
                    name="password" 
                    placeholder="Enter password" 
                    value={formData.password} 
                    onChange={handleChange} 
                /> 
                <p className="error">{errors.password}</p> 
 
                <button type="submit">Submit</button> 
            </form> 
 
            {success && <p className="success">{success}</p>} 
        </div> 
    ); 
}; 
 
export default Form; 