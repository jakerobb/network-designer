// The development page. It isn't part of the build.
import "./dev.css";
import {mount} from "./remote";

await mount(document.getElementById("app")!);
