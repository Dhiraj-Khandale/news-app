import React from 'react';

const Spinner = () => {
    return (
      <div className="text-center my-3">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden my-3">Loading...</span>
        </div>
      </div>
    );
  
}

export default Spinner