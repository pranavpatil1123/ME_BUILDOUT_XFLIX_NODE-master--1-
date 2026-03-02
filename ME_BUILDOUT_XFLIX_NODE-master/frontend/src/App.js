import "./App.css";
import Videos from "./Components/Videos";
import { Switch, Route} from "react-router-dom";
import VideoPage from "./Components/VideoPage";

export const config = {
  endpoint: `https://xflix-reactnode.herokuapp.com/v1/videos`,
};


function App() {
  return (
    <div className="App">
      <Switch>
        <Route path="/" exact>
          <Videos />
        </Route>
        <Route path="/video/:id" exact>
          <VideoPage />
        </Route>
      </Switch>
    </div>
  );
}

export default App;
