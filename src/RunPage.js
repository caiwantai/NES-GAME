import React, { Component } from "react";
import { Button, Progress } from "reactstrap";
import { Link, useLocation, useParams } from "react-router-dom";

import config from "./config";
import ControlsModal from "./ControlsModal";
import Emulator from "./Emulator";
import RomLibrary from "./RomLibrary";
import { loadBinary } from "./utils";

import "./RunPage.css";

function withParams(Component) {
  return (props) => (
    <Component {...props} params={useParams()} location={useLocation()} />
  );
}

/*
 * The UI for the emulator. Also responsible for loading ROM from URL or file.
 */
class RunPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      romName: null,
      romData: null,
      running: false,
      paused: false,
      controlsModalOpen: false,
      loading: true,
      loadedPercent: 3,
      error: null,
    };
  }

  render() {
    const searchParams = new URLSearchParams(this.props.location.search);
    const search = searchParams.get("search") || "";
    const page = searchParams.get("page") || "";

    const backLink = search || page
      ? `/?search=${encodeURIComponent(search)}${page ? `&page=${page}` : ""}`
      : "/";

    return (
      <div className="RunPage">
        <nav
          className="navbar navbar-expand"
          ref={(el) => {
            this.navbar = el;
          }}
        >
          <ul className="navbar-nav" style={{ width: "200px" }}>
            <li className="navitem">
              <Link to={backLink} className="nav-link">
                &lsaquo; 返回主页
              </Link>
            </li>
          </ul>
          <ul className="navbar-nav ms-auto me-auto">
            <li className="navitem">
              <span className="navbar-text me-3">{this.state.romName}</span>
            </li>
          </ul>
          <ul className="navbar-nav" style={{ width: "300px" }}>
            <li className="navitem">
              <Button
                outline
                color="primary"
                onClick={this.toggleControlsModal}
                className="me-3"
              >
                键盘\手柄设置
              </Button>
              <Button
                outline
                color="primary"
                onClick={this.handlePauseResume}
                disabled={!this.state.running}
              >
                {this.state.paused ? "恢复" : "暂停"}
              </Button>
            </li>
          </ul>
        </nav>

        <div
          className="screen-container"
          ref={(el) => {
            this.screenContainer = el;
          }}
        >
          {this.state.error ? (
            <div className="error-container">
              <div className="error-message">
                <h3>游戏加载失败</h3>
                <p>{this.state.error}</p>
                <p className="text-muted">
                  请检查游戏文件是否存在，或返回主页选择其他游戏
                </p>
              </div>
            </div>
          ) : this.state.loading ? (
            <Progress
              value={this.state.loadedPercent}
              style={{
                position: "absolute",
                width: "70%",
                left: "15%",
                top: "48%",
              }}
            />
          ) : this.state.romData ? (
            <Emulator
              romData={this.state.romData}
              paused={this.state.paused}
              onError={this.handleEmulatorError}
              ref={(emulator) => {
                this.emulator = emulator;
              }}
            />
          ) : null}

          {/* TODO: lift keyboard and gamepad state up */}
          {this.state.controlsModalOpen && (
            <ControlsModal
              isOpen={this.state.controlsModalOpen}
              toggle={this.toggleControlsModal}
              keys={this.emulator.keyboardController.keys}
              setKeys={this.emulator.keyboardController.setKeys}
              promptButton={this.emulator.gamepadController.promptButton}
              gamepadConfig={this.emulator.gamepadController.gamepadConfig}
              setGamepadConfig={
                this.emulator.gamepadController.setGamepadConfig
              }
            />
          )}
        </div>
      </div>
    );
  }

  componentDidMount() {
    window.addEventListener("resize", this.layout);
    this.layout();
    this.load();
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.layout);
    if (this.currentRequest) {
      this.currentRequest.abort();
    }
  }

  load = () => {
    console.log("load");
    if (this.props.params.slug) {
      const slug = this.props.params.slug;
      const isLocalROM = /^local-/.test(slug);
      const romHash = slug.split("-")[1];
      const romInfo = isLocalROM
        ? RomLibrary.getRomInfoByHash(romHash)
        : config.ROMS[slug];

      if (!romInfo) {
        this.setState({ error: `No such ROM: ${slug}` });
        return;
      }

      if (isLocalROM) {
        this.setState({ romName: romInfo.name });
        const localROMData = localStorage.getItem("blob-" + romHash);
        this.handleLoaded(localROMData);
      } else {
        this.setState({ romName: romInfo.description });
        this.currentRequest = loadBinary(
          romInfo.url,
          (err, data) => {
            if (err) {
              this.setState({ error: `Error loading ROM: ${err.message}` });
            } else {
              this.handleLoaded(data);
            }
          },
          this.handleProgress,
        );
      }
    } else if (this.props.location.state && this.props.location.state.file) {
      let reader = new FileReader();
      reader.readAsBinaryString(this.props.location.state.file);
      reader.onload = (e) => {
        this.currentRequest = null;
        this.handleLoaded(reader.result);
      };
    } else {
      this.setState({ error: "No ROM provided" });
    }
  };

  handleProgress = (e) => {
    if (e.lengthComputable) {
      this.setState({ loadedPercent: (e.loaded / e.total) * 100 });
    }
  };

  handleLoaded = (data) => {
    this.setState({ running: true, loading: false, romData: data });
  };

  handlePauseResume = () => {
    this.setState({ paused: !this.state.paused });
  };

  handleEmulatorError = (error) => {
    let errorMessage = error.message;

    if (errorMessage.includes("mapper not supported")) {
      errorMessage = "此游戏使用了不支持的mapper芯片，无法在当前模拟器中运行。";
    } else if (errorMessage.includes("invalid ROM")) {
      errorMessage = "无效的ROM文件，请检查文件是否损坏。";
    }

    this.setState({
      running: false,
      loading: false,
      error: errorMessage,
    });
  };

  layout = () => {
    let navbarHeight = parseFloat(window.getComputedStyle(this.navbar).height);
    this.screenContainer.style.height = `${window.innerHeight - navbarHeight
      }px`;
    if (this.emulator) {
      this.emulator.fitInParent();
    }
  };

  toggleControlsModal = () => {
    this.setState({ controlsModalOpen: !this.state.controlsModalOpen });
  };
}

export default withParams(RunPage);
