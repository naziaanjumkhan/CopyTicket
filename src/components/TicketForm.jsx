import { Code2, Github, Mail, Upload, User } from "lucide-react";
import React, { useRef, useState } from "react";

const TicketForm = ({onGenerateTicket}) => {

  const [formData ,setFormData] = useState({
    fullName:"",
    email:"",
    githubusername:"",
    avatar:"",

  });

  const [errors, setErrors] = useState({});
  const fileInputRef = useRef();

  const handleInputChange =(e)=>{
    const{name, value} = e.target;
    setFormData((prev)=>({...prev, [name]: value}));

    if(errors[name]){
      setErrors((prev)=>({...prev, [name]: undefined}));
    }
  };
  
  const validateForm =()=>{
    const newErrors = {};

    if(!formData.fullName.trim()){
      newErrors.fullName = "Full name is required";
    }

     if(!formData.email.trim()){
      newErrors.email = "Email is required";
    }else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
      newErrors.email = "Email is invalid";
    }
    if(!formData.githubusername.trim()){
      newErrors.githubusername = "GitHub username is required";
    }  
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleFileSelect = (e) =>{
    if(e.target.files && e.target.files[0]){
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) =>{
    if(file.size > 500000){
      setErrors((prev)=> ({...prev, avatar: "File size must be 500KB",
      }));
      return;
    }

    const reader = new FileReader ();
    reader.onload = (e)=>{
      setFormData((prev)=>({...prev, avatar: e.target?.result}));
      setErrors((prev)=>({...prev,avatar: undefined}));
    };
    reader.readAsDataURL(file);
  };



  const handleSubmit = (e) =>{
    e.preventDefault();
    if(validateForm()){
      onGenerateTicket(formData);
    };
    return ;
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/*Header*/}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-3 rounded-3xl">
              <Code2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-white text-3xl font-black mb-2">React Ticket Registration</h1>
          <h2 className="text-white text-3xl font-black mb-3 leading-tight">Form with Avatar <br/> Upload & Validation
          </h2>
          <p className="text-gray-300 text-lg">
            Secure your spot at next year's biggest coding conference
          </p>
        </div>

        {/*Form*/}

        <form className="space-y-0" onSubmit={handleSubmit}>
        <div>
          <label className="block text-white text-sm font-medium mb-3">Upload Avatar</label>
          <div 
          
          className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 cursor-pointer`} onClick={()=>fileInputRef.current?.click()}>
            <input 
            type="file" 
            className="hidden"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleFileSelect}
            />

            {/*Conditional Rendering*/}
          {formData.avatar ?(
              <div className="flex flex-col items-center">
              <img 
              src={formData.avatar} 
              alt="" 
              className="w-16 h-16 rounded-full object-cover mb-2"
              />
              <p className="text-gray-300 text-sm mb-1">Click to Change</p>
              
            </div>
          ) : (
            <div className="flex flex-col items-center">
             <div className="bg-gray-700 p-3 rounded-full mb-3">
                    <Upload className="w-6 h-6 text-gray-400"/>
                </div>
                <p className="text-gray-300 text-sm mb-1">Click to Upload</p>             
            </div>
          )}
          </div>

          {/* Message*/}
          <p className="text-gray-400 text-ms mt-2 flex items-center">Upload your photo (JPG or PNG, max size: 500KB)</p>

          {/*Conditinal Rendering to display Error Message */}
         {errors.avatar &&  (<p className="text-red-400 text-sm mt-1">{errors.avatar}</p>)}
        </div>


        {/* Full Name*/}
        <div className="mt-5">
          <label className=" block text-white text-sm font-medium mb-2">Full Name</label>
          <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
              type="text" 
              id="fullName" 
              name="fullName" 
              value={formData.fullName}
              onChange={handleInputChange}
              className={`w-full bg-gray-800/50 border rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200`} 
              placeholder="Enter Your Full Name"/>
          </div>
          {/* Conditional Redering to Display Error Message*/}
          {errors.fullName &&  (<p className="text-red-400 text-sm mt-1">{errors.fullName}</p>)}
        </div>

         {/* Email Address*/}
        <div className="mt-5">
          <label className=" block text-white text-sm font-medium mb-2">Email Address</label>
          <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full bg-gray-800/50 border rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200`} 
              placeholder="Enter Your Email Address"/>
          </div>
          {/* Conditional Redering to Display Error Message*/}
           {errors.email &&  (<p className="text-red-400 text-sm mt-1">{errors.email}</p>)}
        </div>

          {/* Email Address*/}
        <div className="mt-5">
          <label className=" block text-white text-sm font-medium mb-2">Github Username</label>
          <div className="relative">
              <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
              type="text" 
              id="githubUsername" 
              name="githubusername" 
              value={formData.githubusername}
              onChange={handleInputChange}
              className={`w-full bg-gray-800/50 border rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200`} 
              placeholder="@yourusername"/>
          </div>
             {errors.githubusername &&  (<p className="text-red-400 text-sm mt-1">{errors.githubusername}</p>)}
          </div>
          <button className="mt-5 w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl">Generate My Ticket</button>
        </form>
      </div>
    </div>
  );
        }
        

export default TicketForm;
