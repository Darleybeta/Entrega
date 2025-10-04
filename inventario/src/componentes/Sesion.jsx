    import { RiLockPasswordFill } from "react-icons/ri";
    import { IoAccessibility } from "react-icons/io5";
    import './styles/Sesion.css'

    export default function  Sesion({handleSubmit,setContraseña,setUsuario}){
            return(
                <div className='general'>
                <h1 className='titulo'>Sistema web de inventario</h1>
                    <div className='formulario'>
                    <h2 className='subtitulo'>Login</h2>
                    <p className='descripcion'>Iniciar sesión</p>
                    <form onSubmit={handleSubmit}>
                        <div>
                        <input 
                            className='inputformulario' 
                            type='text' 
                            name='usuario'
                            placeholder='Usuario'
                            onChange={(e)=>setUsuario(e.target.value)}  
                        />
                        <IoAccessibility />
                        </div>
                        <div>
                        <input 
                            className='inputformulario' 
                            name='contraseña' 
                            type='password' 
                            placeholder='Contraseña'
                            onChange={(e)=>setContraseña(e.target.value)}
                        />
                        <RiLockPasswordFill />
                        </div>
                        <button className='BotonEnv' type='submit'>Ingresar</button>
                    </form>
                    </div>
       
                </div>
            )
        }