import logo from './logo.svg';
import "./App.css"

function  App(){

  


  return (
    <div className='container'  >

        <div className='Header' style={{backgroundColor:"black", color:"white"}}><h1>Header</h1></div>
        <div className='menu' style={{backgroundColor:"yellow"}}><h1>Menu</h1></div>
        < div className='content'  style={{backgroundColor:"orange"}}><h1>Content</h1></div>
        <div className='footer' style={{backgroundColor:"pink"}}><h1>Footer</h1></div>
        {/* <div className='' style={{backgroundColor:"pink"}}>footer</div> */}
       

        
    </div>
  );
}

export default App;
