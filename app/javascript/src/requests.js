import $ from 'jquery';

$.ajaxSetup({
  headers: {
    'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content')
  }
});

const API_KEY = 1;

export function indexTasks(successCB, errorCB) {
  $.ajax({
    type: 'GET',
    url: `/api/tasks?api_key=${API_KEY}`,
    success: successCB,
    error: errorCB
  });
}

export function postTask(content, successCB, errorCB) {
  $.ajax({
    type: 'POST',
    url: `/api/tasks?api_key=${API_KEY}`,
    data: {
      task: { content: content }
    },
    success: successCB,
    error: errorCB
  });
}

export function deleteTask(id, successCB, errorCB) {
  $.ajax({
    type: 'DELETE',
    url: `/api/tasks/${id}?api_key=${API_KEY}`,
    success: successCB,
    error: errorCB
  });
}

export function markComplete(id, successCB, errorCB) {
  $.ajax({
    type: 'PUT',
    url: `/api/tasks/${id}/mark_complete?api_key=${API_KEY}`,
    success: successCB,
    error: errorCB
  });
}

export function markActive(id, successCB, errorCB) {
  $.ajax({
    type: 'PUT',
    url: `/api/tasks/${id}/mark_active?api_key=${API_KEY}`,
    success: successCB,
    error: errorCB
  });
}
