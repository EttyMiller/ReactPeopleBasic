import React from 'react';

class PersonForm extends React.Component {

    render() {
        return (
            <div className='row bg-light p-4 rounded mb-3'>
                <div className='col-md-3'>
                    <input type='text'
                        name='firstName'
                        value={this.props.currentPerson.firstName}
                        placeholder='First Name'
                        onChange={this.props.onTextChange}
                    >
                    </input>
                </div>
                <div className='col-md-3'>
                    <input type='text'
                        name='lastName'
                        value={this.props.currentPerson.lastName}
                        placeholder='Last Name'
                        onChange={this.props.onTextChange}
                    >
                    </input>
                </div>
                <div className='col-md-3'>
                    <input type='text'
                        name='age'
                        value={this.props.currentPerson.age}
                        placeholder='Age'
                        onChange={this.props.onTextChange}
                    >
                    </input>
                </div>
                <div className="col-md-1">
                    <button className="btn btn-primary" onClick={this.props.onAddClick} >Add</button>
                </div>
                <div className="col-md-2">
                    <button className="btn btn-warning ml-3" onClick={this.props.onClearClick} >Clear All</button>
                </div>
            </div>
        );
    }
}

export default PersonForm;