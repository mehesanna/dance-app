import { Instructor } from './Instructor';
import { Location } from './Location';

export type DanceClass = {
  id: string;

  title: string;

  instructor: Instructor;

  date: string;

  location: Location;

  capacity: number;
};