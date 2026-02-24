import { ToastContainer } from "react-toastify"
import MainContainer from "./containers/MainContainer"
import { useLiferayData } from "./hooks"
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const { loading, liferayUser } = useLiferayData()
  if (loading) return <></>
  return (
    <>
      <ToastContainer style={{
        width: 'fit-content',
        padding: '1.25rem',
        textAlign: 'justify',
        marginLeft: '0.5rem',
        lineHeight: '1.5'
      }}/>
      <MainContainer dataUser={liferayUser} />
    </>
  ) 
}
export default App