import {environment} from '../../environments/environment';

const baseURL = environment.API;

const cars = `${baseURL}/cars`

const urls = {
  cars: {
    base: cars,
    byId: (id: number): string => `${cars}/${id}`
  }
}

export {
  urls
}
