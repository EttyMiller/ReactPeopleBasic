import React from 'react';

class PersonRow extends React.Component {

    getClassName = (a) => {
        console.log(a);
        var age = parseInt(a)
        console.log(age > 65 ? 'table-danger' : '');
        return age > 65 ? 'table-danger' : '';
    }

    render() {
        let index = 0;
        if (!this.props.people.length) {
            return;
        }
        return this.props.people.map(p => <tr className={this.getClassName(p.age)} id={index+1} >
                                             <td>{p.firstName}</td>
                                             <td>{p.lastName}</td>
                                             <td>{p.age}</td>
                                          </tr>);
    }

}

export default PersonRow;