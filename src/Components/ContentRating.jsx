
import { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,

      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));

      },

      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    };
  }
  render() {
    return (
     <>
     <div className = 'content-rating'>
      <p>
      React , JavaScript is a single-threaded language. The runtime processes messages from a queue one at a time, and it calls a function associated with each new message, creating a call stack frame with the function arguments and local variables. The call stack shrinks and grows based on the function needs. When the call stack is empty upon function completion, JavaScript proceeds to the next message in the queue. This is called the event loop, described as run to completion because each message is fully processed before the next message is considered. However, the language concurrency model describes the event loop as non-blocking: program I/O is performed using events and callback functions. This means, for example, that JavaScript can process a mouse click while waiting for a database query to return information. JavaScript built-in classes, such as Array and Object, also have prototypes that can be modified. However, its generally considered bad practice to modify built-in objects, because third-party code may use or inherit methods and properties from these objects, and may not expect the prototype to be modified.
     </p>
     <div className= 'rating-buttons'>
      < button className= "like-button" onClick={this.state.handleLike} >
        Like ({this.state.likes})
      </button>
      < button className = "dislike-button" onClick={this.state.handleDislike}>
        Dislike ({this.state.dislikes})
      </button>
     </div>
     </div>
     </>
    );
  }
}

export default ContentRating