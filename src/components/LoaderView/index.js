import {Component} from 'react'
import Loader from 'react-loader-spinner'

class LoaderView extends Component {
  render() {
    return (
      <div
        data-testid="loader"
        style={{display: 'flex', justifyContent: 'center', padding: 24}}
      >
        <Loader type="ThreeDots" height={50} width={50} />
      </div>
    )
  }
}

export default LoaderView
