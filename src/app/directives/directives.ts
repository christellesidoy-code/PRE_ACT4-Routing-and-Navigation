import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;
  projects = [
    { name: 'Angular CV Website', tech: 'Angular' },
    { name: 'The British Table Restaurant Website', tech: 'MongoDB and Express' },
    { name: 'Swift Share Community App', tech: 'PHP and MariaDB' }
  ];
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  toggleProjects() { this.showProjects = !this.showProjects; }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') return this.proficiencies;
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}
