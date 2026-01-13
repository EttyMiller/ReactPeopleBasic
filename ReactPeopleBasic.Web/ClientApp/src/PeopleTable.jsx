import React from 'react'
import PersonRow from './PersonRow';
import PersonForm from './PersonForm';

class PeopleTable extends React.Component {

    state = {
        currentPerson: {
            firstName: '',
            lastName: '',
            age: ''
        },
        people: []
    }

    getTable = () => {
        return (
            <table className="table table-hover table-striped">
                <thead>
                    <tr>
                        <th >First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    <PersonRow people={this.state.people} />
                </tbody>
            </table>
        );
    };

    onTextChange = (e) => {
        const copy = { ...this.state.currentPerson }
        const field = e.target.name;
        copy[field] = e.target.value;
        this.setState({ currentPerson: copy });
    };

    onAddClick = () => {
        const copy = [ ...this.state.people ];
        copy.push({ ...this.state.currentPerson })
        this.setState({ people: copy })
        this.clearForm();
    }

    onClearClick = () => {
        this.setState({ people: [] })
        this.clearForm();
    }

    clearForm = () => {
        this.setState({ currentPerson: { firstName:'', lastName: '', age: ''} })
    }

    render() {
        return (
            <div className='container mt-5'>
                <PersonForm
                    onTextChange={this.onTextChange}
                    currentPerson={this.state.currentPerson}
                    onAddClick={this.onAddClick}
                    onClearClick={this.onClearClick}
                />
                {this.getTable()}
            </div>
        );
    };
}

export default PeopleTable;