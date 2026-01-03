import React, { Component } from "react";
import "./ListPage.css";
import { ListGroup } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import config from "./config";

import RomLibrary from "./RomLibrary";

function withNavigation(Component) {
  return (props) => <Component {...props} navigate={useNavigate()} location={useLocation()} />;
}

class ListPage extends Component {
  constructor(props) {
    super(props);
    const searchParams = new URLSearchParams(this.props.location.search);
    const searchTerm = searchParams.get("search") || "";
    const currentPage = parseInt(searchParams.get("page")) || 1;

    this.state = {
      romLibrary: RomLibrary.load(),
      searchTerm: searchTerm,
      currentPage: currentPage,
      itemsPerPage: 10,
    };
  }
  render() {
    const filteredGames = Object.keys(config.ROMS)
      .filter((key) => {
        const gameName = config.ROMS[key]["name"].toLowerCase();
        return gameName.includes(this.state.searchTerm.toLowerCase());
      })
      .sort((a, b) => {
        const sortOrderA = config.ROMS[a]["sortOrder"] || 9999;
        const sortOrderB = config.ROMS[b]["sortOrder"] || 9999;

        if (sortOrderA !== sortOrderB) {
          return sortOrderA - sortOrderB;
        }

        const nameA = config.ROMS[a]["name"];
        const nameB = config.ROMS[b]["name"];

        const isChineseA = /[\u4e00-\u9fa5]/.test(nameA);
        const isChineseB = /[\u4e00-\u9fa5]/.test(nameB);

        if (isChineseA && !isChineseB) return -1;
        if (!isChineseA && isChineseB) return 1;

        return nameA.localeCompare(nameB, "zh-CN");
      });

    const totalPages = Math.ceil(
      filteredGames.length / this.state.itemsPerPage,
    );
    const indexOfLastGame = this.state.currentPage * this.state.itemsPerPage;
    const indexOfFirstGame = indexOfLastGame - this.state.itemsPerPage;
    const currentGames = filteredGames.slice(indexOfFirstGame, indexOfLastGame);

    return (
      <div
        className="drop-zone"
        onDragOver={this.handleDragOver}
        onDrop={this.handleDrop}
      >
        <div className="container ListPage py-4">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <header className="mb-4">
                <h1 className="mb-3">游戏</h1>
                <p></p>
              </header>

              <div className="search-box mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder={`搜索游戏... (共${filteredGames.length}个游戏)`}
                  value={this.state.searchTerm}
                  onChange={this.handleSearchChange}
                />
              </div>

              <ListGroup className="mb-4">
                {currentGames.map((key) => (
                  <Link
                    key={key}
                    to={`/run/${encodeURIComponent(key)}?search=${encodeURIComponent(this.state.searchTerm)}&page=${this.state.currentPage}`}
                    className="list-group-item"
                  >
                    {config.ROMS[key]["name"]}
                    <span className="float-end">&rsaquo;</span>
                  </Link>
                ))}
              </ListGroup>

              {totalPages > 1 && (
                <div className="pagination-container mb-4">
                  <nav aria-label="游戏分页">
                    <ul className="pagination justify-content-center">
                      <li
                        className={`page-item ${this.state.currentPage === 1 ? "disabled" : ""
                          }`}
                      >
                        <button
                          className="page-link"
                          onClick={() =>
                            this.handlePageChange(this.state.currentPage - 1)
                          }
                          disabled={this.state.currentPage === 1}
                        >
                          上一页
                        </button>
                      </li>

                      {[...Array(totalPages)].map((_, index) => {
                        const pageNumber = index + 1;
                        if (
                          pageNumber === 1 ||
                          pageNumber === totalPages ||
                          (pageNumber >= this.state.currentPage - 1 &&
                            pageNumber <= this.state.currentPage + 1)
                        ) {
                          return (
                            <li
                              key={pageNumber}
                              className={`page-item ${this.state.currentPage === pageNumber
                                ? "active"
                                : ""
                                }`}
                            >
                              <button
                                className="page-link"
                                onClick={() =>
                                  this.handlePageChange(pageNumber)
                                }
                              >
                                {pageNumber}
                              </button>
                            </li>
                          );
                        }
                        return null;
                      })}

                      <li
                        className={`page-item ${this.state.currentPage === totalPages
                          ? "disabled"
                          : ""
                          }`}
                      >
                        <button
                          className="page-link"
                          onClick={() =>
                            this.handlePageChange(this.state.currentPage + 1)
                          }
                          disabled={this.state.currentPage === totalPages}
                        >
                          下一页
                        </button>
                      </li>
                    </ul>
                  </nav>
                  <div className="pagination-info text-center text-muted">
                    第 {this.state.currentPage} 页，共 {totalPages} 页，总计{" "}
                    {filteredGames.length} 个游戏
                  </div>
                </div>
              )}
              {this.state.romLibrary.length > 0 ? (
                <div>
                  <p>Previously played:</p>

                  <ListGroup className="mb-4">
                    {this.state.romLibrary
                      .sort((a, b) => new Date(b.added) - new Date(a.added))
                      .map((rom) => (
                        <Link
                          key={rom.hash}
                          to={"run/local-" + rom.hash}
                          className="list-group-item"
                        >
                          {rom.name}
                          <span
                            onClick={(e) => {
                              e.preventDefault();
                              this.deleteRom(rom.hash);
                            }}
                            className="delete"
                            title="Delete"
                          >
                            &times;
                          </span>
                          <span className="float-end">&rsaquo;</span>
                        </Link>
                      ))}
                  </ListGroup>
                </div>
              ) : null}
              <footer className="text-center mt-1 pt-2">
                <a
                  className="author-text"
                  href="https://gitee.com/caiwantai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  created by: caiwantai
                </a>
              </footer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  deleteRom = (hash) => {
    RomLibrary.delete(hash);
    this.updateLibrary();
  };

  updateLibrary = () => {
    this.setState({ romLibrary: RomLibrary.load() });
  };

  handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  handleSearchChange = (e) => {
    const searchTerm = e.target.value;
    const currentPage = 1;
    this.setState({ searchTerm, currentPage });
    this.updateURL(searchTerm, currentPage);
  };

  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
    this.updateURL(this.state.searchTerm, pageNumber);
    window.scrollTo(0, 0);
  };

  updateURL = (searchTerm, currentPage) => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (currentPage > 1) params.set("page", currentPage);
    const queryString = params.toString();
    this.props.navigate(queryString ? `?${queryString}` : "/");
  };

  handleDrop = (e) => {
    e.preventDefault();

    const file = e.dataTransfer.items
      ? e.dataTransfer.items[0].getAsFile()
      : e.dataTransfer.files[0];

    RomLibrary.save(file).then((rom) => {
      this.updateLibrary();
      this.props.history.push({ pathname: "run/local-" + rom.hash });
    });
  };
}

export default withNavigation(ListPage);
