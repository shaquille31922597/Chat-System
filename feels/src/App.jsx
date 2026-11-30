import RoutesPath from './routes/routesPath';
import NavBar from './components/navBar'

const App=()=> {
    return (
        <div>
         <NavBar />
            <main>
              <RoutesPath />
            </main>
        </div>
    )
}
export default App;