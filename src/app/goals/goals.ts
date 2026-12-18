import { Component } from '@angular/core';

type GoalStatus = 'Planned' | 'In progress' | 'Done';

interface Goal {
  title: string;
  note: string;
  category: string;
  status: GoalStatus;
}

@Component({
  selector: 'app-goals',
  templateUrl: './goals.html'
})
export class Goals {
  // Placeholder items — replace with real ones.
  goals: Goal[] = [
    {
      title: 'Sample goal: earn a Java certification',
      note: 'Placeholder. Say which exam and by when.',
      category: 'Learning',
      status: 'Planned',
    },
    {
      title: 'Sample goal: ship a side project',
      note: 'Placeholder. Link the repo once it exists.',
      category: 'Building',
      status: 'In progress',
    },
    {
      title: 'Sample goal: reach English B2',
      note: 'Placeholder.',
      category: 'Personal',
      status: 'Done',
    },
  ];
}
