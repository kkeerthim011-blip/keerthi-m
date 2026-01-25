import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
<h1>Add Customer</h1>
<input placeholder="Name"value={customer.name}onChange={(e)=>setcustomer({...customer,name:e.target.value})}
<input placeholder="Email"value={customer.email}onChange={(e)=>setcustomer({...customer,email:e.target.value})}
<input placeholder="Phone"value={customer.phone}onChange={(e)=>setcustomer({...customer,phone:e.target.value})}
<button onclick={add customer}>Add Customer</button>
<h1>Add Mobile</h1>
<input placeholder="BrandID"value={customer.BrandID}onChange={(e)=>setcustomer({...customer,BrandID:e.target.value})}
<input placeholder="Mobile Name"value={customer.Mobile Name}onChange={(e)=>setcustomer({...customer,Mobile Name:e.target.value})}
<input placeholder="Price"value={customer.Price}onChange={(e)=>setcustomer({...customer,Price:e.target.value})}
<button onclick={add mobile}>Add Mobile</button></div>


}

export default App;
