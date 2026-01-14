import React, { Component } from "react";
import { Button, TextField } from "@material-ui/core";
import styled from "styled-components";
import { inject, observer } from "mobx-react";

import "./SignUpPage.scss";
import ErrorMessage from "../../components/ErrorMessage";

const Heading = styled.h1`
  margin-top: 0;
`;

const FormContainer = styled.div`
  max-width: 480px;
  width: 100%;
  background-color: #edf4ff;
  padding: 30px;
  border-radius: 5px;
`;

const FormField = styled(TextField)`
  width: 100%;
`;

class SignUpPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
      errorMessage: null,
    };
  }

  submit = async () => {
    const { username, password } = this.state;

    try {
      await this.props.userStore.signup(username, password);
      window.location.hash = "/signin";
    } catch (error) {
      // Safe error handling
      const errorMessage =
        error.response?.data?.message || "Something went wrong";
      this.setState({ errorMessage });
    }
  };

  render() {
    const { errorMessage } = this.state;

    return (
      <div className="fullscreen-wrapper">
        <FormContainer>
          <Heading>Join us!</Heading>
          <p>Start managing tasks easily.</p>

          {errorMessage && <ErrorMessage message={errorMessage} />}

          <div>
            <FormField
              id="outlined-username"
              label="Username"
              margin="dense"
              variant="outlined"
              onChange={(e) => this.setState({ username: e.target.value })}
            />
          </div>

          <div>
            <FormField
              id="outlined-password"
              label="Password"
              margin="dense"
              variant="outlined"
              type="password"
              onChange={(e) => this.setState({ password: e.target.value })}
            />
          </div>

          <p>
            Passwords must contain at least 1 upper case letter, 1 lower case
            letter and one number OR special character.
          </p>

          <hr />

          <div>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              onClick={this.submit}
            >
              SIGN UP
            </Button>
          </div>
        </FormContainer>
      </div>
    );
  }
}

// Wrap the class with inject + observer instead of using decorators
export default inject("userStore", "routerStore")(observer(SignUpPage));
