import $ from 'jquery';
import {
  indexTasks,
  postTask,
  deleteTask,
  markComplete,
  markActive
} from './requests';

let allTasks = [];
let currentFilter = 'all';

function applyFilter(tasks) {
  if (currentFilter === 'active') {
    return tasks.filter(t => !t.completed);
  }
  if (currentFilter === 'completed') {
    return tasks.filter(t => t.completed);
  }
  return tasks;
}

function renderTasks(response) {
  const tasks = response.tasks || response;
  allTasks = tasks;

  const filtered = applyFilter(allTasks);

  const htmlString = filtered.map(task => {
    const statusClass = task.completed ? 'text-muted' : '';
    const statusText = task.completed ? '(completed)' : '';
    const toggleLabel = task.completed ? 'Mark Active' : 'Mark Complete';

    return `
      <div class="col-12 mb-2">
        <div class="border rounded p-2 d-flex justify-content-between align-items-center task" data-id="${task.id}">
          <span class="${statusClass}">
            ${task.content} ${statusText}
          </span>
          <div>
            <button class="btn btn-sm btn-outline-success toggle-complete mr-2">${toggleLabel}</button>
            <button class="btn btn-sm btn-outline-danger delete-task">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  $('#tasks').html(htmlString);
}

function loadTasks() {
  indexTasks(renderTasks, function (req, err) {
    console.log('Error loading tasks', err);
  });
}

// Turbolinks: garante que o JS roda toda vez que a página carrega
$(document).on('turbolinks:load', function () {
  // carregar tasks na inicialização
  loadTasks();

  // criar nova task
  $('#add-task').on('click', function () {
    const content = $('#new-task-content').val().trim();
    if (!content) {
      alert('Task cannot be empty!');
      return;
    }

    postTask(content,
      function () {
        $('#new-task-content').val('');
        loadTasks();
      },
      function (req, err) {
        console.log('Error creating task', err);
      }
    );
  });

  // botões de filtro (All / Active / Completed)
  $('.filter-btn').on('click', function () {
    currentFilter = $(this).data('filter');
    renderTasks({ tasks: allTasks });
  });

  // remover task (event delegation, porque tasks são dinâmicas)
  $('#tasks').on('click', '.delete-task', function () {
    const id = $(this).closest('.task').data('id');
    deleteTask(id,
      function () {
        loadTasks();
      },
      function (req, err) {
        console.log('Error deleting task', err);
      }
    );
  });

  // marcar completa / ativa
  $('#tasks').on('click', '.toggle-complete', function () {
    const $taskDiv = $(this).closest('.task');
    const id = $taskDiv.data('id');
    const task = allTasks.find(t => t.id === id);
    const fn = task && task.completed ? markActive : markComplete;

    fn(id,
      function () {
        loadTasks();
      },
      function (req, err) {
        console.log('Error updating task', err);
      }
    );
  });
});
