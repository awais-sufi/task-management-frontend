import React, { Component } from "react";
import { TextField, FormControl, Button } from "@material-ui/core";
import styled from "styled-components";
import { inject, observer } from "mobx-react";
import ErrorMessage from "../../components/ErrorMessage";

const FormWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FormContainer = styled.div`
  max-width: 480px;
  width: 100%;
  background-color: #edf4ff;
  padding: 30px;
  border-radius: 5px;
`;

class CreateTaskPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      description: "",
      errorMessage: null,
    };
  }

  handleSubmitTask = async () => {
    const { tasksStore } = this.props;
    const { name, description } = this.state;

    try {
      await tasksStore.createTask(name, description);
      window.location.hash = "/tasks";
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong";
      this.setState({ errorMessage });
    }
  };

  render() {
    return (
      <FormWrapper>
        <FormContainer>
          <h1>Create a new task</h1>
          <p>Provide information about the task you wish to complete.</p>

          {this.state.errorMessage && (
            <ErrorMessage message={this.state.errorMessage} />
          )}

          <FormControl fullWidth>
            <TextField
              label="Name"
              placeholder="Name"
              margin="normal"
              variant="outlined"
              onChange={(e) => this.setState({ name: e.target.value })}
            />
          </FormControl>

          <FormControl fullWidth>
            <TextField
              label="Description"
              placeholder="Description"
              multiline
              rows={8}
              margin="normal"
              variant="outlined"
              onChange={(e) => this.setState({ description: e.target.value })}
            />
          </FormControl>

          <Button
            style={{ marginTop: "10px" }}
            fullWidth
            variant="contained"
            color="primary"
            onClick={this.handleSubmitTask}
          >
            CREATE TASK
          </Button>
        </FormContainer>
      </FormWrapper>
    );
  }
}

// Wrap the class with inject + observer instead of using decorators
export default inject("tasksStore", "routerStore")(observer(CreateTaskPage));
